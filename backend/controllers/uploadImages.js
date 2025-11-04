const fs = require("fs");
const path = require("path");
const upload = require("../middlewares/uploadMiddleware");
const Resume = require("../models/resumeModel");

const uploadResumeImages = async (req, res) => {
  try {
    const fieldsMiddleware = upload.fields([
      { name: "thumbnail", maxCount: 1 },
      { name: "profilePreview", maxCount: 1 },
    ]);

    // Run multer middleware
    fieldsMiddleware(req, res, async (err) => {
      if (err) {
        console.error("Multer error:", err);
        return res.status(400).json({
          message: "Error uploading files",
          error: err.message,
        });
      }

      const resumeId = req.params.id;
      if (!resumeId) {
        return res.status(400).json({ message: "Missing resume ID" });
      }

      if (!req.user || !req.user._id) {
        return res.status(401).json({ message: "Not authorized" });
      }

      const resume = await Resume.findOne({ _id: resumeId, userId: req.user._id });
      if (!resume) {
        return res.status(404).json({ message: "Resume not found" });
      }

      // ✅ Ensure profileInfo exists
      if (!resume.profileInfo) {
        resume.profileInfo = {};
      }

      const uploadFolder = path.join(__dirname, "..", "uploads");
      const baseUrl = `${req.protocol}://${req.get("host")}`;

      const newThumbnail = req.files?.thumbnail?.[0];
      const newProfilePreview = req.files?.profilePreview?.[0];

      // 🔹 Replace old thumbnail
      if (newThumbnail) {
        if (resume.thumbnailLink) {
          const oldThumbnailPath = path.join(
            uploadFolder,
            path.basename(resume.thumbnailLink)
          );
          if (fs.existsSync(oldThumbnailPath)) fs.unlinkSync(oldThumbnailPath);
        }
        resume.thumbnailLink = `${baseUrl}/uploads/${newThumbnail.filename}`;
      }

      // 🔹 Replace old profile image
      if (newProfilePreview) {
        if (resume.profileInfo.profilePreviewUrl) {
          const oldProfilePath = path.join(
            uploadFolder,
            path.basename(resume.profileInfo.profilePreviewUrl)
          );
          if (fs.existsSync(oldProfilePath)) fs.unlinkSync(oldProfilePath);
        }
        resume.profileInfo.profilePreviewUrl = `${baseUrl}/uploads/${newProfilePreview.filename}`;
      }

      await resume.save();

      return res.status(200).json({
        message: "Files uploaded successfully",
        thumbnailLink: resume.thumbnailLink,
        profilePreviewUrl: resume.profileInfo.profilePreviewUrl,
      });
    });
  } catch (error) {
    console.error("Error in uploadResumeImages:", error);
    return res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

module.exports = { uploadResumeImages };
