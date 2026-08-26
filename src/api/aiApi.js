import axios from "axios";

const API_URL =
  process.env.REACT_APP_API_URL || "http://localhost:5001/api";

export const generateDebateSummary = async (debateId) => {
  try {
    const response = await axios.post(
      `${API_URL}/ai/debate-summary/${debateId}`,
      {},
      {
        withCredentials: true,
      }
    );

    return response.data;
  } catch (error) {
    console.error("AI summary error:", error);

    throw new Error(
      error.response?.data?.message ||
        "Failed to generate AI summary"
    );
  }
};