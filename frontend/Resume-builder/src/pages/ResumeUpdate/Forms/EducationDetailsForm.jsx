import React from "react";
import Input from "../../../components/inputs/Input";
import { LuTrash2, LuPlus } from "react-icons/lu";

const EducationDetailsForm = ({
  educationInfo = [], // ✅ ensures map() never fails
  updateArrayItem,
  addArrayItem,
  removeArrayItem,
}) => {
  return (
    <div className="p-4">
      <h2 className="text-lg font-semibold mb-4">Education</h2>

      {educationInfo.map((education, index) => (
        <div key={index} className="border p-3 mb-3 rounded">
          <Input
            label="Degree"
            placeholder="BCA, MCA, B.tech"
            type="text"
            value={education.degree || ""}
            onChange={({ target }) =>
              updateArrayItem(index, "degree", target.value)
            }
          />

          <Input
            label="Institute"
            placeholder="XYZ University"
            type="text"
            value={education.institution || ""}
            onChange={({ target }) =>
              updateArrayItem(index, "institution", target.value)
            }
          />

          <Input
            label="Start Date"
            type="month"
            value={education.startDate || ""}
            onChange={({ target }) =>
              updateArrayItem(index, "startDate", target.value)
            }
          />

          <Input
            label="End Date"
            type="month"
            value={education.endDate || ""}
            onChange={({ target }) =>
              updateArrayItem(index, "endDate", target.value)
            }
          />

          {educationInfo.length > 1 && (
            <button
              type="button"
              className="text-red-600 flex items-center gap-1 mt-2"
              onClick={() => removeArrayItem(index)}
            >
              <LuTrash2 /> Remove
            </button>
          )}
        </div>
      ))}

      <button
        type="button"
        className="text-blue-600 flex items-center gap-1"
        onClick={() =>
          addArrayItem({
            degree: "",
            institution: "",
            startDate: "",
            endDate: "",
          })
        }
      >
        <LuPlus /> Add Education
      </button>
    </div>
  );
};

export default EducationDetailsForm;
