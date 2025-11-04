import React from "react";
import ProfilePhotoSelector from "../../../components/inputs/ProfilePhotoSelector";
import Input from "../../../components/inputs/Input";

const ProfileInfoForm = ({ profileData, updateSection }) => {
  return (
    <div className="px-5 pt-5">
      <h2 className="text-lg font-semibold text-gray-900">Personal Information</h2>

      <div className="mt-4">
        <ProfilePhotoSelector
          image={profileData?.profileImg || profileData?.profilePreviewUrl}
          setImage={(value) => updateSection("profileImg", value)}
          preview={profileData?.profilePreviewUrl}
          setPreview={(value) => updateSection("profilePreviewUrl", value)}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Full Name Input */}
          <Input
            value={profileData?.fullName || ""}
            onChange={({ target }) => updateSection("fullName", target.value)}
            label="Full Name"
            placeholder="Yukta"
            type="text"
          />

          {/* Designation Input - Fixed Typo */}
          <Input
            value={profileData?.designation || ""}
            onChange={({ target }) => updateSection("designation", target.value)}
            label="Designation"
            placeholder="UI Designer"
            type="text"
          />

          {/* Summary Textarea */}
          <div className="col-span-2 mt-3">
            <label className="text-xs font-medium text-slate-600">Summary</label>
            <textarea
              placeholder="Short Introduction"
              className="w-full border rounded-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={4}
              value={profileData?.summary || ""}
              onChange={({ target }) => updateSection("summary", target.value)}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileInfoForm;
