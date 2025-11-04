import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  LuArrowBigRight,
  LuArrowLeft,
  LuCircleAlert,
  LuDownload,
  LuPalette,
  LuSave,
  LuTrash2,
} from "react-icons/lu";
import toast from "react-hot-toast";
import Modal from "../../components/Modal.jsx";
import DashboardLayout from "../../components/layouts/DashboardLayout";
import TitleInput from "../../components/inputs/TitleInput.jsx";
import { useReactToPrint } from "react-to-print";
import { API_PATHS } from "../../utils/apiPaths.js";
import axiosInstance from "../../utils/axiosInstance";
import StepProgress from "../../components/StepProgress.jsx";
import ProfileInfoForm from "./Forms/ProfileInfoForm.jsx";
import ContactInfoForm from "./Forms/ContactInfoForm.jsx";
import WorkExperienceForm from "./Forms/WorkExperienceForm.jsx";
import EducationDetailsForm from "./Forms/EducationDetailsForm.jsx";
import SkillsInfoForm from "./Forms/SkillsInfoForm.jsx";
import ProjectsDetailForm from "./Forms/ProjectDetailsForm.jsx";
import CertificationInfoForm from "./Forms/CertificationInfoForm.jsx";
import AdditionalInfoForm from "./Forms/AdditionalInfoForm.jsx";
import RenderResume from "../../components/ResumeTemplates/RenderResume.jsx";
import {
  fixTailwindColors,
  captureElementAsImage,
  dataURLtoFile,
} from "../../utils/helper.js";
import ThemeSelector from "./Forms/ThemeSelector.jsx";

const EditResume = () => {
  const { resumeId } = useParams();
  const navigate = useNavigate();

  const resumeRef = useRef(null);
  const resumeDownloadRef = useRef(null);

  const [baseWidth, setBaseWidth] = useState(800);
  const [openThemeSelector, setOpenThemeSelector] = useState(false);
  const [openPreviewModal, setOpenPreviewModal] = useState(false);
  const [currentPage, setCurrentPage] = useState("profile-info");
  const [progress, setProgress] = useState(0);
  const [errorMsg, setErrorMsg] = useState("");
  const [isLoading, setLoading] = useState(false);

  const [resumeData, setResumeData] = useState({
    title: "",
    thumbnailLink: "",
    profileInfo: {
      profilePreviewUrl: "",
      profileImg: null, // file object if user uploads a profile image
      fullName: "",
      designation: "",
      summary: "",
    },
    template: {
      theme: "",
      colorPalette: "",
    },
    contactInfo: {
      email: "",
      phone: "",
      location: "",
      linkedin: "",
      github: "",
      website: "",
    },
    workExperience: [{ company: "", role: "", startDate: "", endDate: "", description: "" }],
    education: [{ degree: "", institution: "", startDate: "", endDate: "" }],
    skills: [{ name: "", progress: 0 }],
    projects: [{ title: "", description: "", github: "", liveDemo: "" }],
    certifications: [{ title: "", issuer: "", year: "" }],
    languages: [{ name: "", progress: 0 }],
    interests: [""],
  });

  const fetchResumeDetailsById = async () => {
    try {
      const response = await axiosInstance.get(API_PATHS.RESUME.GET_BY_ID(resumeId));
      if (response.data) {
        // normalize profileInfo naming if backend used different casing
        const incoming = response.data;
        const normalizedProfileInfo = {
          profilePreviewUrl:
            incoming.profileInfo?.profilePreviewUrl ||
            incoming.profileInfo?.profilePreviewURl ||
            incoming.profileInfo?.profilePreview ||
            "",
          profileImg: incoming.profileInfo?.profileImg || null,
          fullName: incoming.profileInfo?.fullName || incoming.profileInfo?.name || "",
          designation: incoming.profileInfo?.designation || "",
          summary: incoming.profileInfo?.summary || "",
        };

        setResumeData((prev) => ({
          ...prev,
          ...incoming,
          profileInfo: { ...prev.profileInfo, ...normalizedProfileInfo },
        }));
      }
    } catch (error) {
      console.error("Error fetching resume details:", error);
    }
  };

  const updateSection = (section, key, value) => {
    setResumeData((prev) => ({
      ...prev,
      [section]: { ...prev[section], [key]: value },
    }));
  };

  const addArrayItem = (section, newItem) => {
    setResumeData((prev) => ({ ...prev, [section]: [...prev[section], newItem] }));
  };

  const updateArrayItem = (section, index, key, value) => {
    setResumeData((prev) => {
      const updatedArray = [...prev[section]];
      updatedArray[index] = key === null ? value : { ...updatedArray[index], [key]: value };
      return { ...prev, [section]: updatedArray };
    });
  };

  const removeArrayItem = (section, index) => {
    setResumeData((prev) => {
      const updatedArray = [...prev[section]];
      if (updatedArray.length > 1) updatedArray.splice(index, 1);
      else toast.error("At least one entry is required!");
      return { ...prev, [section]: updatedArray };
    });
  };

  // MAIN: upload thumbnail + profilePreview (must match backend)
  const updateResumeImages = async () => {
    try {
      setLoading(true);

      if (!resumeRef.current) {
        toast.error("Nothing to capture");
        setLoading(false);
        return;
      }

      // ensure tailwind style fixes (your helper)
      fixTailwindColors(resumeRef.current);

      // capture preview element as image dataUrl
      const imageDataUrl = await captureElementAsImage(resumeRef.current);

      const thumbnailFile = dataURLtoFile(imageDataUrl, `resume-${resumeId}.png`);
      // profileImg may be a File stored in state from ProfileInfoForm
      const profileImageFile = resumeData?.profileInfo?.profileImg || null;

      const formData = new FormData();
      // IMPORTANT: backend expects 'thumbnail' and 'profilePreview'
      if (thumbnailFile) formData.append("thumbnail", thumbnailFile);
      if (profileImageFile) formData.append("profilePreview", profileImageFile);

      // debug: list formData entries to console (helps ensure correct names & values)
      try {
        // convert entries to array for logging
        // Note: files will be File objects; we log name if available
        const entries = [];
        for (let pair of formData.entries()) {
          const val = pair[1];
          entries.push([pair[0], val && val.name ? val.name : String(val)]);
        }
        // eslint-disable-next-line no-console
        console.log("Uploading FormData entries:", entries);
      } catch (e) {
        // eslint-disable-next-line no-console
        console.log("Unable to enumerate FormData entries for debug", e);
      }

      // Send to backend - do NOT manually set boundary; let axios handle Content-Type
      const uploadResponse = await axiosInstance.put(API_PATHS.RESUME.UPLOAD_IMAGES(resumeId), formData);

      const { thumbnailLink, profilePreviewUrl } = uploadResponse.data || {};
      await updateResumeDetails(thumbnailLink, profilePreviewUrl);

      toast.success("Resume Updated Successfully!");
      navigate("/dashboard");
    } catch (error) {
      // show backend message if present
      const backendMsg = error?.response?.data?.message || error?.message || "Failed to upload images";
      console.error("Error uploading images:", error, backendMsg);
      toast.error(backendMsg);
    } finally {
      setLoading(false);
    }
  };

const updateResumeDetails = async (thumbnailLink, profilePreviewUrl) => {
  try {
    setLoading(true);
    await axiosInstance.put(API_PATHS.RESUME.UPDATE(resumeId), {
      ...resumeData,
      thumbnailLink: thumbnailLink || resumeData.thumbnailLink || "",
      profileInfo: {
        ...resumeData.profileInfo,
        profilePreviewUrl: profilePreviewUrl || resumeData.profileInfo?.profilePreviewUrl || "",
      },
    });
  } catch (err) {
    console.error("Error updating resume details:", err);
  } finally {
    setLoading(false);
  }
};

const handleDeleteResume = async () => {
  try {
    setLoading(true);
    await axiosInstance.delete(API_PATHS.RESUME.DELETE(resumeId));
    toast.success("Resume Deleted Successfully");
    navigate("/dashboard");
  } catch (err) {
    console.error("Error deleting resume:", err);
    toast.error(err?.response?.data?.message || "Failed to delete resume");
  } finally {
    setLoading(false);
  }
};
  const validateAndNext = () => {
    const errors = [];

    switch (currentPage) {
      case "profile-info": {
        const { fullName, designation, summary } = resumeData.profileInfo;
        if (!fullName || !fullName.trim()) errors.push("Full Name is required");
        if (!designation || !designation.trim()) errors.push("Designation is required");
        if (!summary || !summary.trim()) errors.push("Summary is required");
        break;
      }
      case "contact-info": {
        const { email, phone } = resumeData.contactInfo;
        if (!email || !/^\S+@\S+\.\S+$/.test(email)) errors.push("Valid email is required");
        if (!phone || !/^\d{10}$/.test(phone)) errors.push("Valid 10-digit phone number is required");
        break;
      }
      default:
        break;
    }

    if (errors.length > 0) {
      setErrorMsg(errors.join(", "));
      return;
    }

    setErrorMsg("");
    goToNextStep();
  };

  const reactToPrintFn = useReactToPrint({ contentRef: resumeDownloadRef });

  useEffect(() => {
    const updateBaseWidth = () => {
      if (resumeRef.current) setBaseWidth(resumeRef.current.offsetWidth);
    };
    updateBaseWidth();
    window.addEventListener("resize", updateBaseWidth);
    if (resumeId) fetchResumeDetailsById();
    return () => window.removeEventListener("resize", updateBaseWidth);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resumeId]);

  const pages = [
    "profile-info",
    "contact-info",
    "work-experience",
    "education-info",
    "skills",
    "projects",
    "certifications",
    "additional-info",
  ];

  const goToNextStep = () => {
    if (currentPage === "additional-info") setOpenPreviewModal(true);
    const idx = pages.indexOf(currentPage);
    if (idx !== -1 && idx < pages.length - 1) {
      const next = idx + 1;
      setCurrentPage(pages[next]);
      setProgress(Math.round((next / (pages.length - 1)) * 100));
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

};
  const goBack = () => {
    const idx = pages.indexOf(currentPage);
    if (currentPage === "profile-info") navigate("/dashboard");
    if (idx > 0) {
      const prev = idx - 1;
      setCurrentPage(pages[prev]);
      setProgress(Math.round((prev / (pages.length - 1)) * 100));
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const renderForm = () => {
    switch (currentPage) {
      case "profile-info":
        return (
          <ProfileInfoForm
            profileData={resumeData.profileInfo}
            updateSection={(key, value) => updateSection("profileInfo", key, value)}
            onNext={validateAndNext}
          />
        );
      case "contact-info":
        return <ContactInfoForm contactInfo={resumeData.contactInfo} updateSection={(key, value) => updateSection("contactInfo", key, value)} />;
      case "work-experience":
        return (
          <WorkExperienceForm
            workExperience={resumeData.workExperience}
            updateArrayItem={(index, key, value) => updateArrayItem("workExperience", index, key, value)}
            addArrayItem={(newItem) => addArrayItem("workExperience", newItem)}
            removeArrayItem={(index) => removeArrayItem("workExperience", index)}
          />
        );
      case "education-info":
        return (
          <EducationDetailsForm
            educationInfo={resumeData.education}
            updateArrayItem={(index, key, value) => updateArrayItem("education", index, key, value)}
            addArrayItem={(newItem) => addArrayItem("education", newItem)}
            removeArrayItem={(index) => removeArrayItem("education", index)}
          />
        );
      case "skills":
        return (
          <SkillsInfoForm
            skillsInfo={resumeData.skills}
            updateArrayItem={(index, key, value) => updateArrayItem("skills", index, key, value)}
            addArrayItem={(newItem) => addArrayItem("skills", newItem)}
            removeArrayItem={(index) => removeArrayItem("skills", index)}
          />
        );
      case "projects":
        return (
          <ProjectsDetailForm
            projectInfo={resumeData.projects}
            updateArrayItem={(index, key, value) => updateArrayItem("projects", index, key, value)}
            addArrayItem={(newItem) => addArrayItem("projects", newItem)}
            removeArrayItem={(index) => removeArrayItem("projects", index)}
          />
        );
      case "certifications":
        return (
          <CertificationInfoForm
            certifications={resumeData.certifications}
            updateArrayItem={(index, key, value) => updateArrayItem("certifications", index, key, value)}
            addArrayItem={(newItem) => addArrayItem("certifications", newItem)}
            removeArrayItem={(index) => removeArrayItem("certifications", index)}
          />
        );
      case "additional-info":
        return (
          <AdditionalInfoForm
            languages={resumeData.languages}
            interests={resumeData.interests}
            updateArrayItem={(section, index, key, value) => updateArrayItem(section, index, key, value)}
            addArrayItem={(section, newItem) => addArrayItem(section, newItem)}
            removeArrayItem={(section, index) => removeArrayItem(section, index)}
          />
        );
      default:
        return null;
    }
  };

  return (
    <DashboardLayout>
      <div className="container mx-auto mb-4 py-8">
        <div className="flex items-center justify-between gap-5 bg-white rounded-lg border border-gray-200 shadow-sm p-4 mb-4">
          <TitleInput
            title={resumeData.title}
            setTitle={(value) => setResumeData((prev) => ({ ...prev, title: value }))}
          />

          <div className="flex items-center gap-5">
            <button className="btn-small-light" onClick={() => setOpenThemeSelector(true)}>
              <LuPalette className="text-[16px]" />
              <span className="hidden md:block">Change Theme</span>
            </button>

            <button className="btn-small-light" onClick={handleDeleteResume}>
              <LuTrash2 className="text-[16px]" />
              <span className="hidden md:block">Delete</span>
            </button>

            <button className="btn-small-light" onClick={() => setOpenPreviewModal(true)}>
              <LuDownload className="text-[16px]" />
              <span className="hidden md:block">Preview & Download</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <div className="bg-white rounded-lg border border-gray-100 overflow-hidden p-6 transition-shadow duration-200 hover:shadow-lg">
            <StepProgress progress={progress} />
            {renderForm()}

            <div className="mx-5">
              {errorMsg && (
                <div className="flex items-center gap-2 text-[11px] font-medium text-amber-600 bg-amber-100 px-2 py-0.5 my-1 rounded">
                  <LuCircleAlert className="text-md" />
                  {errorMsg}
                </div>
              )}

              <div className="flex items-end justify-end gap-3 mt-3 mb-5">
                <button className="btn-small-light" onClick={goBack}>
                  <LuArrowLeft className="text-[16px]" />
                  Back
                </button>

                <button className="btn-small-light" onClick={updateResumeImages} disabled={isLoading}>
                  <LuSave className="text-[16px]" />
                  {isLoading ? "Updating..." : "Save & Exit"}
                </button>

                <button className="btn-small" onClick={validateAndNext} disabled={isLoading}>
                  {currentPage === "additional-info" ? (
                    <>
                      <LuDownload className="text-[16px]" /> Preview & Download
                    </>
                  ) : (
                    <>
                      Next <LuArrowBigRight className="text-[16px]" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-start justify-center overflow-x-auto">
            <div
              ref={resumeRef}
              className="bg-gray-50 rounded-lg shadow-lg p-6"
              style={{ width: "100%", maxWidth: `${baseWidth}px` }}
            >
              <RenderResume
                templateId={resumeData?.template?.theme || ""}
                resumeData={resumeData}
                colorPalette={resumeData?.template?.colorPalette || []}
                containerWidth={baseWidth}
              />
            </div>
          </div>
        </div>
      </div>

      <Modal isOpen={openThemeSelector} onClose={() => setOpenThemeSelector(false)} title="Change Theme">
        <div className="w-[90vw] h-[80vh]">
          <ThemeSelector
            selectedTheme={resumeData?.template}
            setSelectedTheme={(value) => setResumeData((prev) => ({ ...prev, template: value || prev.template }))}
            resumeData={null}
            onClose={() => setOpenThemeSelector(false)}
          />
        </div>
      </Modal>

      <Modal
  isOpen={openPreviewModal}
  onClose={() => setOpenPreviewModal(false)}
  title={resumeData.title}
  showActionBtn
  actionBtnText="Download"
  actionBtnIcon={<LuDownload className="text-[16px]" />}
  onActionClick={() => reactToPrintFn()}
>
  <div ref={resumeDownloadRef} className="w-[98vw] h-[90vh]">
    <RenderResume
      templateId={resumeData.template?.theme || ""}
      resumeData={resumeData}
      colorPalette={resumeData.template?.colorPalette || []}
    />
  </div>
</Modal>
    </DashboardLayout>
  );
};

export default EditResume;
