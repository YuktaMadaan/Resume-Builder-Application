import React from "react";

const CertificationInfo = ({ title, issuer, year, bgColor }) => {
  return (
    <div className="mb-3">
      <h3 className="text-[15px] font-semibold text-gray-900">{title}</h3>

      <div className="flex items-center gap-2 mt-1">
        {year && (
          <span
            className="text-[11px] font-bold text-gray-800 px-3 py-0.5 rounded-lg"
            style={{ backgroundColor: bgColor }}
          >
            {year}
          </span>
        )}
        {issuer && (
          <p className="text-[12px] text-gray-700 font-medium">{issuer}</p>
        )}
      </div>
    </div>
  );
};

export default CertificationInfo;
