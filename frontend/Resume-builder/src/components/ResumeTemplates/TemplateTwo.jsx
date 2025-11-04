import React, { useEffect, useRef, useState } from "react";
import {
  LuMapPinHouse,
  LuMail,
  LuPhone,
  LuRss,
  LuGithub,
  LuUser,
} from "react-icons/lu";
import { RiLinkedinLine } from "react-icons/ri";
import ContactInfo from "../ResumeSelections/ContactInfo";
import { formatYearMonth } from "../../utils/helper";
import EducationInfo from "../ResumeSelections/EducationInfo";
import LanguageSection from "../ResumeSelections/LanguageSection";
import WorkExperience from "../ResumeSelections/WorkExperience";
import ProjectInfo from "../ResumeSelections/ProjectInfo";
import SkillSection from "../ResumeSelections/SkillSection";
import CertificationInfo from "../ResumeSelections/CertificationInfo";

const DEFAULT_THEME = ["#EBFDFF", "#A1FAFD", "#CEFAFE", "#00B8DB", "#4A5565"];

const Title = ({ text, color }) => (
  <div className="relative w-full mb-2.5 mt-4">
    <span
      className="absolute bottom-0 left-0 w-full h-1"
      style={{ backgroundColor: color }}
    ></span>
    <h2 className="relative text-sm font-bold uppercase">{text}</h2>
  </div>
);

const TemplateTwo = ({ resumeData = {}, colorPalette, containerWidth = 0 }) => {
  const themeColors = colorPalette?.length > 0 ? colorPalette : DEFAULT_THEME;
  const resumeRef = useRef(null);
  const [baseWidth, setBaseWidth] = useState(800);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    if (!resumeRef.current) return;
    const actualBaseWidth = resumeRef.current.offsetWidth || baseWidth;
    setBaseWidth(actualBaseWidth);
    setScale(actualBaseWidth > 0 ? containerWidth / actualBaseWidth : 1);
  }, [containerWidth]);

  const profileUrl = resumeData?.profileInfo?.profilePreviewUrl;
  const fullName = resumeData?.profileInfo?.fullName || "";
  const designation = resumeData?.profileInfo?.designation || "";

  return (
    <div
      ref={resumeRef}
      className="p-6 bg-white"
      style={{
        transform: containerWidth > 0 ? `scale(${scale})` : "none",
        transformOrigin: "top left",
        width: containerWidth > 0 ? `${baseWidth}px` : "auto",
        height: "auto",
      }}
    >
      {/* HEADER */}
      <div className="flex flex-col items-center border-b pb-4">
        <div
          className="w-[100px] h-[100px] rounded-full flex items-center justify-center mb-3"
          style={{ backgroundColor: themeColors[1] }}
        >
          {profileUrl ? (
            <img
              src={profileUrl}
              className="w-[90px] h-[90px] rounded-full"
              alt="Profile"
            />
          ) : (
            <div
              className="text-5xl flex items-center justify-center"
              style={{ color: themeColors[4] }}
            >
              <LuUser />
            </div>
          )}
        </div>

        <h2 className="text-xl font-bold">{fullName}</h2>
        <p className="text-sm">{designation}</p>

        {/* CONTACT INFO */}
        <div className="flex flex-wrap justify-center gap-3 mt-3 text-sm">
          <ContactInfo icon={<LuPhone />} iconBG={themeColors[2]} value={resumeData.contactInfo.phone} />
          <ContactInfo icon={<LuMail />} iconBG={themeColors[2]} value={resumeData.contactInfo.email} />
          <ContactInfo icon={<LuMapPinHouse />} iconBG={themeColors[2]} value={resumeData.contactInfo.location} />
          {resumeData.contactInfo.linkedin && (
            <ContactInfo icon={<RiLinkedinLine />} iconBG={themeColors[2]} value={resumeData.contactInfo.linkedin} />
          )}
          {resumeData.contactInfo.github && (
            <ContactInfo icon={<LuGithub />} iconBG={themeColors[2]} value={resumeData.contactInfo.github} />
          )}
          <ContactInfo icon={<LuRss />} iconBG={themeColors[2]} value={resumeData.contactInfo.website} />
        </div>
      </div>

      {/* SUMMARY */}
      <div className="mt-4">
        <Title text="Professional Summary" color={themeColors[1]} />
        <p className="text-sm font-medium">{resumeData.profileInfo.summary}</p>
      </div>

      {/* EXPERIENCE */}
      <div className="mt-4">
        <Title text="Professional Experience" color={themeColors[1]} />
        {resumeData.workExperience.map((data, index) => (
          <WorkExperience
            key={`work_${index}`}
            company={data.company}
            role={data.role}
            duration={`${formatYearMonth(data.startDate)} - ${formatYearMonth(
              data.endDate
            )}`}
            durationColor={themeColors[4]}
            description={data.description}
          />
        ))}
      </div>

      {/* EDUCATION */}
      <div className="mt-4">
        <Title text="Education" color={themeColors[1]} />
        {resumeData.education.map((data, index) => (
          <EducationInfo
            key={`edu_${index}`}
            degree={data.degree}
            institution={data.institution}
            duration={`${formatYearMonth(data.startDate)} - ${formatYearMonth(
              data.endDate
            )}`}
          />
        ))}
      </div>

      {/* SKILLS */}
      <div className="mt-4">
        <Title text="Skills" color={themeColors[1]} />
        <SkillSection
          skills={resumeData.skills}
          accentColor={themeColors[3]}
          bgColor={themeColors[2]}
        />
      </div>

      {/* PROJECTS */}
      {resumeData.projects.length > 0 && (
        <div className="mt-4">
          <Title text="Projects" color={themeColors[1]} />
          {resumeData.projects.map((project, index) => (
            <ProjectInfo
              key={`project_${index}`}
              title={project.title}
              description={project.description}
              githubLink={project.github}
              liveDemoUrl={project.liveDemo}
              bgColor={themeColors[2]}
            />
          ))}
        </div>
      )}

      {/* CERTIFICATIONS */}
      {resumeData.certifications.length > 0 && (
        <div className="mt-4">
          <Title text="Certifications" color={themeColors[1]} />
          <div className="grid grid-cols-2 gap-2">
            {resumeData.certifications.map((data, index) => (
              <CertificationInfo
                key={`cert_${index}`}
                title={data.title}
                issuer={data.issuer}
                year={data.year}
                bgColor={themeColors[2]}
              />
            ))}
          </div>
        </div>
      )}

      {/* LANGUAGES */}
      {resumeData.languages.length > 0 && (
        <div className="mt-4">
          <Title text="Languages" color={themeColors[1]} />
          <LanguageSection
            languages={resumeData.languages}
            accentColor={themeColors[3]}
            bgColor={themeColors[2]}
          />
        </div>
      )}

      {/* INTERESTS */}
      {resumeData.interests.length > 0 && resumeData.interests[0] !== "" && (
        <div className="mt-4">
          <Title text="Interests" color={themeColors[1]} />
          <div className="flex flex-wrap gap-3 mt-3">
            {resumeData.interests.map((interest, index) => (
              <div
                key={`interest_${index}`}
                className="text-[10px] font-medium py-1 px-3 rounded-lg"
                style={{ backgroundColor: themeColors[2] }}
              >
                {interest}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TemplateTwo;
