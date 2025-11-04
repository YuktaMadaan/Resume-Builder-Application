import React from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../../context/userContext";

const ProfileInfoCard = () => {
  const { user, clearUser } = React.useContext(UserContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    // ✅ Clear user data
    clearUser();

    // ✅ Remove token from localStorage
    localStorage.removeItem("token");

    // ✅ Redirect to Landing Page
    navigate("/");
  };

  if (!user) return null; // fallback UI

  return (
    <div className="flex items-center">
      {/* Profile avatar */}
      <img
        src={user.profileImageUrl || "/default-avatar.png"}
        alt="Profile"
        className="w-11 h-11 bg-gray-300 rounded-full mr-3"
      />

      {/* Name + Logout */}
      <div className="flex flex-col">
        <div className="text-[15px] font-bold">{user.name || "User"}</div>
        <button
          className="text-purple-500 text-sm font-semibold cursor-pointer hover:underline mt-1"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default ProfileInfoCard;
