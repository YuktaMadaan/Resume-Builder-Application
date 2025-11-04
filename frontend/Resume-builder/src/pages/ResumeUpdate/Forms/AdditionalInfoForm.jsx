import React from "react";
import { LuTrash2, LuPlus } from "react-icons/lu";
import Input from "../../../components/inputs/Input";
import RatingInput from "../../../components/ResumeSelections/RatingInput";

const AdditionalInfoForm = ({
  languages = [],
  interests = [],
  updateArrayItem,
  addArrayItem,
  removeArrayItem,
}) => {
  return (
    <div className="space-y-8">
      <h2 className="text-xl font-semibold text-gray-800">Additional Info</h2>

      {/* Languages Section */}
      <div className="space-y-4">
        <h3 className="text-lg font-medium text-gray-700">Languages</h3>
        <div className="space-y-4">
          {languages.map((lang, index) => (
            <div
              key={index}
              className="flex items-start justify-between bg-white rounded-2xl p-4 shadow-sm border border-gray-200"
            >
              <div className="flex-1 space-y-3">
                <Input
                  label="Language"
                  placeholder="e.g. English"
                  value={lang.name || ""}
                  onChange={({ target }) =>
                    updateArrayItem("languages", index, "name", target.value)
                  }
                />

                <div>
                  <label className="block text-sm text-gray-600 mb-1">
                    Proficiency
                  </label>
                  <RatingInput
                    value={lang.progress || 0}
                    onChange={(value) =>
                      updateArrayItem("languages", index, "progress", value)
                    }
                    total={5}
                    activeColor="#a855f7"
                    inactiveColor="#f3e8ff"
                  />
                </div>
              </div>

              {languages.length > 1 && (
                <button
                  type="button"
                  className="ml-3 text-red-500 hover:text-red-600"
                  onClick={() => removeArrayItem("languages", index)}
                >
                  <LuTrash2 size={20} />
                </button>
              )}
            </div>
          ))}

          <button
            type="button"
            className="flex items-center gap-2 text-purple-600 hover:text-purple-700 font-medium"
            onClick={() => addArrayItem("languages", { name: "", progress: 0 })}
          >
            <LuPlus /> Add Language
          </button>
        </div>
      </div>

      {/* Interests Section */}
      <div className="space-y-4">
        <h3 className="text-lg font-medium text-gray-700">Interests</h3>
        <div className="space-y-4">
          {interests.map((interest, index) => (
            <div
              key={index}
              className="flex items-center justify-between bg-white rounded-2xl p-4 shadow-sm border border-gray-200"
            >
              <Input
                placeholder="e.g. Reading"
                value={interest || ""}
                onChange={({ target }) =>
                  updateArrayItem("interests", index, null, target.value)
                }
              />

              {interests.length > 1 && (
                <button
                  type="button"
                  className="ml-3 text-red-500 hover:text-red-600"
                  onClick={() => removeArrayItem("interests", index)}
                >
                  <LuTrash2 size={20} />
                </button>
              )}
            </div>
          ))}

          <button
            type="button"
            className="flex items-center gap-2 text-purple-600 hover:text-purple-700 font-medium"
            onClick={() => addArrayItem("interests", "")}
          >
            <LuPlus /> Add Interest
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdditionalInfoForm;
