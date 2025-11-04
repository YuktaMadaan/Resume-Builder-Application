import React from "react";
import { LuTrash2, LuPlus } from "react-icons/lu";
import Input from "../../../components/inputs/Input";

const CertificationInfoForm = ({
  certifications,
  updateArrayItem,
  addArrayItem,
  removeArrayItem,
}) => {
  return (
    <div className="p-5">
      <h2 className="text-xl font-semibold mb-4">Certifications</h2>

      <div className="space-y-5">
        {certifications.map((cert, index) => (
          <div
            key={index}
            className="border border-gray-200 p-4 rounded-lg shadow-sm bg-gray-50 relative"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <Input
                label="Certification Title"
                placeholder="Full-Stack Developer"
                type="text"
                value={cert.title || ""}
                onChange={({ target }) =>
                  updateArrayItem(index, "title", target.value)
                }
              />

              <Input
                label="Issuer"
                placeholder="Google / Coursera / etc"
                type="text"
                value={cert.issuer || ""}
                onChange={({ target }) =>
                  updateArrayItem(index, "issuer", target.value)
                }
              />

              <Input
                label="Year"
                placeholder="2024"
                type="text"
                value={cert.year || ""}
                onChange={({ target }) =>
                  updateArrayItem(index, "year", target.value)
                }
              />
            </div>

            {/* ✅ Remove Button */}
            {certifications.length > 1 && (
              <button
                type="button"
                className="absolute top-3 right-3 text-red-500 hover:text-red-700"
                onClick={() => removeArrayItem(index)}
              >
                <LuTrash2 className="text-lg" />
              </button>
            )}
          </div>
        ))}

        {/* ✅ Add Button */}
        <button
          type="button"
          className="flex items-center gap-2 text-sm text-purple-600 hover:text-purple-800 border border-purple-400 rounded-lg px-3 py-2"
          onClick={() =>
            addArrayItem({
              title: "",
              issuer: "",
              year: "",
            })
          }
        >
          <LuPlus /> Add Certification
        </button>
      </div>
    </div>
  );
};

export default CertificationInfoForm;
