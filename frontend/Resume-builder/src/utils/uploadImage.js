// src/utils/uploadImage.js
import axiosInstance from "./axiosInstance";
import { API_PATHS } from "./apiPaths";

// ✅ Upload image and return the imageUrl from backend
const uploadImage = async (imageFile) => {
  const formData = new FormData();
  formData.append("image", imageFile);

  try {
    const response = await axiosInstance.post(
      API_PATHS.IMAGE.UPLOAD_IMAGE,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    // ✅ Backend responds with { imageUrl: "http://..." }
    return response.data.imageUrl;
  } catch (error) {
    console.error("Error uploading the image:", error);
    throw error;
  }
};

// ✅ Export default (important!)
export default uploadImage;
