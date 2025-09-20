import React, { useEffect, useState } from 'react';
import { getAllSummaries, getAllQuizzes } from './api/summaries'; // Import the API functions
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const History = () => {
  const [summaries, setSummaries] = useState([]);
  const [quizzes, setQuizzes] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    getAllSummaries()
      .then((data) => {
        console.log('Backend summaries response:', data);
        if (Array.isArray(data)) {
          setSummaries(data);
        } else if (data && Array.isArray(data.summaries)) {
          setSummaries(data.summaries);
        } else {
          setSummaries([]);
        }
      })
      .catch((err) => {
        setError("Could not fetch summaries. Please check your login and backend.");
        setSummaries([]);
      });
    
    getAllQuizzes()
      .then((data) => {
        // Support both array and object response
        if (Array.isArray(data)) {
          setQuizzes(data);
        } else if (data && Array.isArray(data.quizzes)) {
          setQuizzes(data.quizzes);
        } else {
          setQuizzes([]);
        }
      })
      .catch(() => setQuizzes([]));
  }, []);

  // Quiz score statistics
  const quizScores = quizzes || [];
  const scoreValues = quizScores.map(q => q.score ?? 0);
  const avgScore = scoreValues.length ? (scoreValues.reduce((a, b) => a + b, 0) / scoreValues.length).toFixed(2) : 0;
  const maxScore = scoreValues.length ? Math.max(...scoreValues) : 0;
  const totalQuizzes = scoreValues.length;
  const chartData = {
    labels: quizScores.map(q => q.created_at ? new Date(q.created_at).toLocaleDateString() : q.id),
    datasets: [
      {
        label: 'Quiz Score',
        data: scoreValues,
        fill: false,
        borderColor: 'rgb(99, 102, 241)',
        backgroundColor: 'rgba(99, 102, 241, 0.5)',
        tension: 0.2,
      },
    ],
  };
  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { display: false },
      title: { display: true, text: 'Quiz Scores Over Time' },
    },
    scales: {
      y: { beginAtZero: true, stepSize: 1 },
    },
  };

  return (
    <div className="max-w-3xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold mb-8 text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">History</h1>
      <div className="mb-10">
        <h2 className="text-xl font-semibold mb-4 text-blue-700">Previous Summarizations</h2>
        {error && <div className="text-red-500 mb-2">{error}</div>}
        <div className="space-y-4">
          {summaries.length === 0 && <div className="text-gray-500">No summaries yet.</div>}
          {summaries.map((item) => (
            <div key={item.id} className="bg-white rounded-xl shadow p-4 border border-blue-100">
              <div className="text-xs text-gray-400 mb-1">{item.date}</div>
              <div className="text-indigo-700"><span className="font-semibold">Summary:</span> {item.summary}</div>
            </div>
          ))}
        </div>
      </div>
      <div>
        <h2 className="text-xl font-semibold mb-4 text-purple-700">Quiz Marks Evaluation</h2>
        <div className="space-y-4">
          {quizzes.length === 0 && <div className="text-gray-500">No quiz results yet.</div>}
          {quizzes.map((quiz, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow p-4 border border-purple-100 mb-4">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <div className="text-xs text-gray-400">{quiz.date ? new Date(quiz.date).toLocaleString() : ''}</div>
                  <div className="text-gray-700 font-semibold">Score: {quiz.score} / {quiz.total_questions}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mb-10">
        <h2 className="text-xl font-semibold mb-4 text-purple-700">Quiz Score Statistics</h2>
        {quizScores.length === 0 ? (
          <div className="text-gray-500">No quiz scores yet.</div>
        ) : (
          <>
            <div className="flex flex-wrap gap-8 mb-6">
              <div className="bg-white rounded-xl shadow p-4 border border-purple-100 min-w-[150px] text-center">
                <div className="text-xs text-gray-400">Average Score</div>
                <div className="text-2xl font-bold text-purple-700">{avgScore}</div>
              </div>
              <div className="bg-white rounded-xl shadow p-4 border border-purple-100 min-w-[150px] text-center">
                <div className="text-xs text-gray-400">Highest Score</div>
                <div className="text-2xl font-bold text-purple-700">{maxScore}</div>
              </div>
              <div className="bg-white rounded-xl shadow p-4 border border-purple-100 min-w-[150px] text-center">
                <div className="text-xs text-gray-400">Total Quizzes</div>
                <div className="text-2xl font-bold text-purple-700">{totalQuizzes}</div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow p-6 border border-purple-100">
              <Line data={chartData} options={chartOptions} />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default History;
