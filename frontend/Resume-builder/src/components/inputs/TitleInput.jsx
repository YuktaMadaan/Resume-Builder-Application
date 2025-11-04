import React, { useState } from "react";
import { LuPencil, LuCheck } from "react-icons/lu";

const TitleInput = ({ title, setTitle }) => {
  const [showInput, setShowInput] = useState(false);

  return (
    <div className="flex items-center gap-3 p-2 bg-white rounded-md border border-gray-200 hover:border-purple-400 transition-all">
      {showInput ? (
        <>
          <input
            type="text"
            placeholder="Resume Title"
            className="text-base md:text-lg bg-transparent outline-none text-gray-800 font-semibold border-b border-gray-300 pb-1 flex-1 focus:border-purple-500 transition-colors"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button
            className="p-2 rounded-full hover:bg-purple-100 transition-colors"
            onClick={() => setShowInput((prevState) => !prevState)}
          >
            <LuCheck className="text-[18px] text-purple-600" />
          </button>
        </>
      ) : (
        <>
          <h2 className="text-base md:text-lg font-semibold text-gray-800">
            {title || "Untitled Resume"}
          </h2>
          <button
            className="p-2 rounded-full hover:bg-purple-100 transition-colors"
            onClick={() => setShowInput((prevState) => !prevState)}
          >
            <LuPencil className="text-[18px] text-purple-500" />
          </button>
        </>
      )}
    </div>
  );
};

export default TitleInput;
