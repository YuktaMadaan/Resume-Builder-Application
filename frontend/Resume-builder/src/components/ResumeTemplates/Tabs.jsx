import React from "react";

const Tabs = ({ tabs, activeTab, setActiveTab }) => {
  return (
    <div className="my-2">
      <div className="flex border-b border-gray-200">
        {tabs.map((tab) => (
          <button
            key={tab.label}
            onClick={() => setActiveTab(tab.label)}
            className={`relative px-4 py-2 text-sm font-medium transition-colors duration-200 ${
              activeTab === tab.label
                ? "text-purple-700"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            <div className="flex items-center">
              <span className="text-[14px] font-semibold">
                {tab.label}
              </span>
            </div>

            {/* Active underline */}
            {activeTab === tab.label && (
              <div className="absolute bottom-0 left-0 w-full h-[3px] bg-gradient-to-r from-purple-500/85 to-purple-700 rounded-t-sm"></div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Tabs;
