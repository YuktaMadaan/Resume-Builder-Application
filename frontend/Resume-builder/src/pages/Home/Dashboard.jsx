// src/pages/Dashboard/Dashboard.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import DashboardLayout from "../../components/layouts/DashboardLayout";
import { LuCirclePlus } from "react-icons/lu";
import moment from "moment";
import ResumeSummaryCard from "../../components/Cards/ResumeSummaryCard";
import CreateResumeForm from "./CreateResumeForm";
import Modal from "../../components/Modal";

const Dashboard = () => {
  const navigate = useNavigate();
  const [allResumes, setResumes] = useState([]);
  const [openCreateModal, setOpenCreateModal] = useState(false);

  const fetchAllResumes = async () => {
    try {
      const response = await axiosInstance.get(API_PATHS.RESUME.GET_ALL);
      setResumes(response.data);
    } catch (error) {
      console.error("Error fetching resumes:", error);
    }
  };

  useEffect(() => {
    fetchAllResumes();
  }, []);

  return (
    <DashboardLayout>
      {/* Header Section with decorative gradient */}
      <div className="mb-8 px-4 md:px-0">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-purple-600 via-pink-500 to-indigo-500 p-6 shadow-lg">
          <div className="absolute -top-8 -right-8 w-48 h-48 bg-white opacity-5 rounded-full blur-3xl" />
          <div className="flex justify-between items-center relative z-10">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-white">
                My Resumes
              </h1>
              <p className="text-purple-100 text-sm md:text-base mt-1">
                Manage and customize your resumes in one place.
              </p>
            </div>
            <button
              onClick={() => setOpenCreateModal(true)}
              className="flex items-center gap-2 bg-white/90 text-purple-700 px-4 py-2 rounded-lg shadow hover:bg-white transition-all duration-200"
            >
              <LuCirclePlus className="text-lg" />
              <span>Create New</span>
            </button>
          </div>
          {/* Stats row inside header */}
          <div className="mt-6 relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg flex flex-col">
              <span className="text-xs text-purple-100">Total Resumes</span>
              <span className="text-2xl font-bold text-white mt-1">{allResumes.length}</span>
              <span className="text-xs text-purple-100 mt-2">Customize them or create a new one</span>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg flex flex-col">
              <span className="text-xs text-purple-100">Last Updated</span>
              <span className="text-2xl font-bold text-white mt-1">
                {allResumes?.length
                  ? moment(
                      allResumes
                        .map((r) => r.updatedAt || r.createdAt)
                        .filter(Boolean)
                        .sort()
                        .reverse()[0]
                    ).fromNow()
                  : "—"}
              </span>
              <span className="text-xs text-purple-100 mt-2">Keep your resumes fresh</span>
            </div>
          </div>
        </div>
      </div>

      {/* Resume Grid Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4 md:px-0 pb-10">
        {/* Add New Resume Card */}
        <div
          onClick={() => setOpenCreateModal(true)}
          className="h-[280px] flex flex-col items-center justify-center border-2 border-dashed border-purple-200 rounded-2xl bg-white hover:bg-purple-50 transition-all duration-200 cursor-pointer hover:shadow-md"
        >
          <div className="w-14 h-14 flex items-center justify-center bg-purple-100 rounded-2xl mb-3">
            <LuCirclePlus className="text-purple-500 text-2xl" />
          </div>
          <h3 className="font-semibold text-gray-800">Add New Resume</h3>
          <p className="text-gray-500 text-sm mt-1">Start fresh or use a template</p>
        </div>

        {/* Resume Cards */}
        {allResumes?.map((resume) => (
          <ResumeSummaryCard
            key={resume._id}
            imgUrl={resume?.thumbnailLink || "/default-thumbnail.jpg"}
            title={resume?.title || "Untitled Resume"}
            lastUpdated={
              resume?.updatedAt
                ? moment(resume.updatedAt).format("DD MMM, YYYY")
                : ""
            }
            onSelect={() => navigate(`/resume/${resume._id}`)}
          />
        ))}
      </div>

      {/* Create Resume Modal */}
      <Modal
        isOpen={openCreateModal}
        onClose={() => setOpenCreateModal(false)}
        hideHeader
      >
        <div className="p-4 md:p-6">
          <CreateResumeForm />
        </div>
      </Modal>
    </DashboardLayout>
  );
};

export default Dashboard;
