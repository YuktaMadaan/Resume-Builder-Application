import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../../components/inputs/Input";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";

const CreateResumeForm = () => {
  const [title, setTitle] = useState("");
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  const handleCreateResume = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      setError("Title is required");
      return;
    }

    setError("");
    try {
      const response = await axiosInstance.post(API_PATHS.RESUME.CREATE, {
        title,
      });
      if (response.data?._id) {
        navigate(`/resume/${response.data?._id}`);
      }
    } catch (error) {
      if (error.response?.data?.message) {
        setError(error.response.data.message);
      } else {
        setError("An error occurred. Please try again.");
      }
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-gray-50">
      <div className="w-[90vw] md:w-[500px] bg-white rounded-2xl shadow-2xl p-10 flex flex-col items-center">
        <h3 className="text-2xl font-semibold text-gray-900 text-center">
          Create New Resume
        </h3>
        <p className="text-sm text-gray-600 mt-2 mb-6 text-center leading-relaxed">
          Give your resume a title to get started. You can edit all details later.
        </p>

        <form
          onSubmit={handleCreateResume}
          className="w-full flex flex-col gap-5"
        >
          <Input
            value={title}
            onChange={({ target }) => setTitle(target.value)}
            label="Resume Title"
            labelClassName="font-medium text-gray-800"
            placeholder="e.g. John Doe Resume"
            type="text"
          />

          {error && (
            <p className="text-red-500 text-xs text-center pb-2">{error}</p>
          )}

          <button
            type="submit"
            className="w-full py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-all duration-200 shadow-md"
          >
            Create Resume
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateResumeForm;
