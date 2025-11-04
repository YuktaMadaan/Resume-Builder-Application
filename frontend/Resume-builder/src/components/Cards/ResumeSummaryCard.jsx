import React, { useState, useEffect } from "react";
import { getLightColorFromImage } from "../../utils/helper";

const ResumeSummaryCard = ({ imgUrl, title, lastUpdated, onSelect }) => {
  const [bgColor, setBgColor] = useState("#ffffff");

  useEffect(() => {
    if (imgUrl) {
      getLightColorFromImage(imgUrl)
        .then((color) => setBgColor(color))
        .catch(() => setBgColor("#ffffff"));
    }
  }, [imgUrl]);

  return (
    <div
      onClick={onSelect}
      className="h-[300px] flex flex-col gap-3 items-center justify-center rounded-lg border border-gray-300 hover:border-purple-400 hover:bg-purple-50 cursor-pointer shadow-sm p-3"
      style={{ backgroundColor: bgColor }}
    >
      {imgUrl ? (
        <img
          src={imgUrl}
          alt={title}
          className="w-full h-48 object-contain rounded-md shadow"
        />
      ) : (
        <div className="w-16 h-16 bg-purple-200/60 rounded-full flex items-center justify-center">
          <span className="text-xl font-bold text-purple-500">
            {title?.[0]}
          </span>
        </div>
      )}
      <h3 className="font-semibold text-gray-800 text-center">{title}</h3>
      <p className="text-sm text-gray-500">{lastUpdated}</p>
    </div>
  );
};

export default ResumeSummaryCard;
