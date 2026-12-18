
import axios from "axios";

const API_BASE_URL = "http://127.0.0.1:8000/api/v1";

export const getPackages = async () => {
  try {
    const response = await axios.get(
      `${API_BASE_URL}/public/packages/`
    );

    return response.data;
  } catch (error) {
    console.error("Failed to fetch packages:", error);
    throw error;
  }
};
