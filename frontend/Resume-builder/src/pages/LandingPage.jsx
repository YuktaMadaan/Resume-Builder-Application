import React, { useContext, useState } from "react";
import HERO_IMG from "../assets/hero-img.png";
import { useNavigate } from "react-router-dom";
import Modal from "../components/Modal";
import Login from "./Auth/Login";
import SignUp from "./Auth/SignUp";
import { UserContext } from "../context/userContext";
import ProfileInfoCard from "../components/Cards/ProfileInfoCard";

const LandingPage = () => {
  const { user } = useContext(UserContext);
  const navigate = useNavigate();
  const [openAuthModal, setOpenAuthModal] = useState(false);
  const [currentPage, setCurrentPage] = useState("login");

  const handleCTA = () => {
    if (!user) setOpenAuthModal(true);
    else navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-purple-50 via-white to-purple-100">
      {/* ===== Navbar ===== */}
      <header className="w-full py-5 px-6 md:px-16 flex items-center justify-between shadow-sm bg-white/70 backdrop-blur-md sticky top-0 z-50 border-b border-purple-200/40">
        <div className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-wide">
          Resume<span className="text-purple-600">Builder</span>
        </div>

        {user ? (
          <ProfileInfoCard />
        ) : (
          <button
            onClick={() => setOpenAuthModal(true)}
            className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-6 py-2 rounded-lg font-semibold shadow-md hover:scale-105 hover:shadow-lg transition-transform"
          >
            Login / Sign Up
          </button>
        )}
      </header>

      {/* ===== Hero Section ===== */}
      <main className="flex flex-col md:flex-row items-center justify-between container mx-auto px-6 md:px-16 py-20 gap-12">
        {/* Left Content */}
        <div className="md:w-1/2 text-center md:text-left animate-fadeInUp">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
            Create Your{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-500">
              Professional Resume
            </span>{" "}
            in Minutes
          </h1>
          <p className="text-gray-700 text-lg mb-8 leading-relaxed">
            Craft a standout resume effortlessly with modern templates, instant
            customization, and one-click downloads. Perfect for students,
            professionals, and job seekers.
          </p>

          <button
            onClick={handleCTA}
            className="bg-gradient-to-r from-purple-600 to-indigo-500 text-white px-10 py-3 rounded-lg font-semibold text-lg shadow-lg hover:scale-105 hover:shadow-xl transition-transform"
          >
            Get Started for Free 🚀
          </button>
        </div>

        {/* Right Image */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src={HERO_IMG}
            alt="Resume Preview"
            className="w-full max-w-lg rounded-3xl shadow-2xl hover:scale-105 transition-transform"
          />
        </div>
      </main>

      {/* ===== Features Section ===== */}
      <section className="py-20 bg-white">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
          ✨ Why Choose <span className="text-purple-600">ResumeBuilder?</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-6 md:px-16">
          {[
            {
              title: "Easy Editing",
              color: "from-indigo-400 to-purple-500",
              desc: "Edit sections in real-time with an intuitive interface and instant preview.",
            },
            {
              title: "Modern Templates",
              color: "from-purple-400 to-pink-500",
              desc: "Choose from sleek, customizable templates that make your resume stand out.",
            },
            {
              title: "Instant PDF Export",
              color: "from-green-400 to-teal-500",
              desc: "Download your resume instantly as a print-ready, professional PDF.",
            },
          ].map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border border-purple-100"
            >
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-r ${feature.color} flex items-center justify-center text-white text-lg font-bold mb-4 shadow-md`}
              >
                {index + 1}
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== How It Works Section ===== */}
      <section className="bg-gradient-to-r from-purple-50 to-indigo-50 py-16 px-6 md:px-16 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-10 text-gray-900">
          🧩 How It Works
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            { step: "1️⃣", title: "Sign Up", desc: "Create your free account in seconds." },
            { step: "2️⃣", title: "Fill Details", desc: "Add your personal, education, and job info." },
            { step: "3️⃣", title: "Download", desc: "Preview and download your polished resume." },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white shadow-md hover:shadow-lg p-6 rounded-2xl border border-purple-100 transition-all"
            >
              <div className="text-4xl mb-3">{item.step}</div>
              <h3 className="text-xl font-semibold text-purple-700 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== Footer ===== */}
      <footer className="bg-white border-t border-purple-200 mt-16 py-6 text-center text-sm text-gray-600">
        <p>
          🚀 Built with 💜 by <span className="font-semibold text-purple-700">Yukta</span> — MCA Project
        </p>
      </footer>

      {/* ===== Auth Modal ===== */}
      <Modal
        isOpen={openAuthModal}
        onClose={() => {
          setOpenAuthModal(false);
          setCurrentPage("login");
        }}
        hideHeader
      >
        <div>
          {currentPage === "login" && <Login setCurrentPage={setCurrentPage} />}
          {currentPage === "signup" && (
            <SignUp setCurrentPage={setCurrentPage} />
          )}
        </div>
      </Modal>
    </div>
  );
};

export default LandingPage;
