// backend/controllers/resumeController.js
const fs = require("fs");
const path = require("path");
const Resume = require("../models/resumeModel");

// @desc Create a new resume
// @route POST /api/resume
// @access Private
const createResume = async (req, res) => {
  try {
    const { title, ...rest } = req.body;

    // Default fallback values
    const defaultResumeData = {
      profileInfo: {
        profilePreviewUrl: "",
        fullName: "",
        designation: "",
        summary: "",
      },
      contactInfo: {
        email: "",
        phone: "",
        address: "",
        location: "",
        website: "",
        linkedin: "",
        github: "",
      },
      workExperience: [],
      education: [],
      skills: [],
      projects: [],
      certifications: [],
      languages: [],
      interests: [],
    };

    // Merge defaults + provided data
    const resume = await Resume.create({
      userId: req.user._id,
      title,
      ...defaultResumeData,
      ...rest,
    });

    res.status(201).json(resume);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// @desc Get all resumes for a user
// @route GET /api/resume
// @access Private
const getUserResumes = async (req, res) => {
  try {
    const resumes = await Resume.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(resumes);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// @desc Get a single resume by ID
// @route GET /api/resume/:id
// @access Private
const getResumeById = async (req, res) => {
  try {
    const resume = await Resume.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!resume) {
      return res.status(404).json({ message: "Resume not found" });
    }
    res.json(resume);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// @desc Update a resume
// @route PUT /api/resume/:id
// @access Private
const updateResume = async (req, res) => {
  try {
    console.log("PUT body:", req.body);

    const resume = await Resume.findById(req.params.id);

    if (!resume || resume.userId.toString() !== req.user._id.toString()) {
      return res.status(404).json({ message: "Resume not found" });
    }

    // Merge only provided fields into existing resume
    Object.keys(req.body).forEach((key) => {
      if (typeof req.body[key] === "object" && !Array.isArray(req.body[key])) {
        // deep merge for nested objects (like profileInfo, contactInfo)
        resume[key] = { ...resume[key]._doc, ...req.body[key] };
      } else {
        resume[key] = req.body[key];
      }
    });

    const updated = await resume.save();
    res.json(updated);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// @desc Delete a resume
// @route DELETE /api/resume/:id
// @access Private
const deleteResume = async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.id);

    if (!resume || resume.userId.toString() !== req.user._id.toString()) {
      return res.status(404).json({ message: "Resume not found" });
    }

    const uploadFolder = path.join(__dirname, "..", "uploads");

    // Delete thumbnail if exists
    if (resume.thumbnailLink) {
      const oldThumbnailPath = path.join(uploadFolder, path.basename(resume.thumbnailLink));
      if (fs.existsSync(oldThumbnailPath)) fs.unlinkSync(oldThumbnailPath);
    }

    // Delete profile preview if exists
    if (resume.profileInfo?.profilePreviewUrl) {
      const oldProfilePath = path.join(uploadFolder, path.basename(resume.profileInfo.profilePreviewUrl));
      if (fs.existsSync(oldProfilePath)) fs.unlinkSync(oldProfilePath);
    }

    await resume.deleteOne();
    res.json({ message: "Resume deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  createResume,
  getUserResumes,
  getResumeById,
  updateResume,
  deleteResume,
};
