import React from "react";

const ActionLink = ({ icon, link, bgColor }) => {
  if (!link) return null; // Prevent rendering if no link provided

  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-3 text-[13px] font-medium underline break-all cursor-pointer"
    >
      <div
        className="w-[25px] h-[25px] flex items-center justify-center rounded-full"
        style={{ backgroundColor: bgColor }}
      >
        {icon}
      </div>
      {link}
    </a>
  );
};

export default ActionLink;
