import axios from "axios";

const API_BASE = "http://localhost:8000";

export const saveSummary = async (original, summary) => {
  const token = localStorage.getItem("token");
  const res = await axios.post(
    `${API_BASE}/history/save-summary`,
    { original, summary },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return res.data;
};

export const getAllSummaries = async () => {
  const token = localStorage.getItem("token");
  const res = await axios.get(`${API_BASE}/history/summaries`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
};

export const saveQuiz = async (quizData) => {
  const token = localStorage.getItem("token");
  return axios.post(
    `${API_BASE}/history/save-quiz`,
    { quiz_data: JSON.stringify(quizData) },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};

export const getAllQuizzes = async () => {
  const token = localStorage.getItem("token");
  const res = await axios.get(`${API_BASE}/history/quiz-scores`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  console.log(res.data);
  return res.data;
};
