import React, { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../../components/inputs/Input";
import { validateEmail } from "../../utils/helper";
import ProfilePhotoSelector from "../../components/inputs/ProfilePhotoSelector";
import { UserContext } from "../../context/userContext";
import uploadImage from "../../utils/uploadImage";
import { API_PATHS } from "../../utils/apiPaths";
import axiosInstance from "../../utils/axiosInstance";

const SignUp = () => {
  const [profilePic, setProfilePic] = useState(null);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  const { updateUser } = useContext(UserContext);
  const navigate = useNavigate();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 20);
    return () => clearTimeout(t);
  }, []);

  const handleSignUp = async (e) => {
    e.preventDefault();
    setError("");

    if (!fullName.trim()) {
      setError("Please enter full name.");
      return;
    }

    if (!validateEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!password.trim()) {
      setError("Please enter the password.");
      return;
    }

    try {
      let profileImageUrl = "";

      // ✅ Upload image first (if selected)
      if (profilePic) {
        profileImageUrl = await uploadImage(profilePic);
      }

      // ✅ Debug log
      console.log("📤 Sending signup request to:", API_PATHS.AUTH.REGISTER);
      console.log("📦 Payload:", { fullName, email, password, profileImageUrl });

      const response = await axiosInstance.post(API_PATHS.AUTH.REGISTER, {
        name: fullName,
        email,
        password,
        profileImageUrl,
      });

      console.log("✅ Signup Response:", response.data);

      const { token } = response.data;

      if (token) {
        localStorage.setItem("token", token);
        updateUser(response.data);
        navigate("/dashboard");
      }
    } catch (error) {
      console.error("❌ Signup Error:", error);

      if (error.response?.data?.message) {
        setError(error.response.data.message);
      } else if (error.message.includes("Network")) {
        setError("Cannot reach server. Please check if backend is running.");
      } else {
        setError("Something went wrong. Please try again.");
      }
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-50 px-4">
      <div
        className={`w-full max-w-md md:w-[33vw] p-7 bg-white rounded-lg shadow-lg flex flex-col transition-all duration-500 ease-out transform hover:scale-[1.02] ${
          mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        <h3 className="text-lg font-semibold text-black text-center">
          Create an Account
        </h3>
        <p className="text-xs text-slate-700 mt-2 mb-6 text-center">
          Join us today by entering your details below.
        </p>

        <form onSubmit={handleSignUp} className="flex flex-col gap-4">
          <ProfilePhotoSelector image={profilePic} setImage={setProfilePic} />

          <Input
            value={fullName}
            onChange={({ target }) => setFullName(target.value)}
            label="Full Name"
            labelClassName="font-bold"
            placeholder="Enter your full name"
            type="text"
          />

          <Input
            value={email}
            onChange={({ target }) => setEmail(target.value)}
            label="Email Address"
            labelClassName="font-bold"
            placeholder="yukta@example.com"
            type="email"
          />

          <Input
            value={password}
            onChange={({ target }) => setPassword(target.value)}
            label="Password"
            labelClassName="font-bold"
            placeholder="Min 8 Characters"
            type="password"
          />

          {error && (
            <p className="text-red-500 text-xs pb-2.5 text-center">{error}</p>
          )}

          <button
            type="submit"
            className="btn-primary bg-black text-white py-2 rounded mt-2"
          >
            SIGN UP
          </button>

          <p className="text-[13px] text-slate-800 mt-3 text-center">
            Already have an account?{" "}
            <button
              type="button"
              className="font-medium text-primary underline cursor-pointer"
              onClick={() => navigate("/login")}
            >
              Login
            </button>
          </p>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
