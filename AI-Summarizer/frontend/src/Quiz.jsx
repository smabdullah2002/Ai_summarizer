import axios from "axios";
import React, { useState, } from "react";
import { saveQuiz } from './api/summaries';

function Quiz() {
  const [inputText, setInputText] = useState("");
  const [numQuestions, setNumQuestions] = useState(5);
  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [animateScore, setAnimateScore] = useState(false);

  const generateQuiz = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token"); // after login you stored the JWT here

      const res = await axios.post(
        "http://localhost:8000/generate-quiz",
        {
          text: inputText,
          num_questions: numQuestions,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const quizData = res.data.quiz;


      setTimeout(() => {
        setQuiz(quizData.quiz);
        setAnswers({});
        setSubmitted(false);
        setCurrentQuestion(0);
        setShowResults(false);
        setLoading(false);
      }, 2000);
    } catch (err) {
      console.error(err);
      setQuiz([]);
      setLoading(false);
    }
  };

  const handleAnswer = (qIndex, option) => {
    if (submitted) return;

    setAnswers((prev) => ({
      ...prev,
      [qIndex]: option,
    }));
  };

  const handleSubmit = async () => {
    setSubmitted(true);
    // Save quiz result to database
    try {
      const score = calculateScore();
      const quizData = {
        score,
        questions: quiz,
        answers,
        date: new Date().toISOString(),
      };
      await saveQuiz(quizData);
    } catch (err) {
      // Optionally show error
      console.error('Failed to save quiz result:', err);
    }

    setTimeout(() => {
      setShowResults(true);
      setAnimateScore(true);
    }, 500);
  };

  const handleReset = () => {
    setQuiz(null);
    setInputText("");
    setNumQuestions(5);
    setAnswers({});
    setSubmitted(false);
    setCurrentQuestion(0);
    setShowResults(false);
    setAnimateScore(false);
  };

  const nextQuestion = () => {
    if (currentQuestion < quiz.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const calculateScore = () => {
    if (!quiz) return 0;

    let correctCount = 0;
    quiz.forEach((q, index) => {
      if (answers[index] && answers[index].startsWith(q.answer)) {
        correctCount++;
      }
    });

    return correctCount;
  };

  const getScoreMessage = () => {
    const score = calculateScore();
    const percentage = (score / quiz.length) * 100;

    if (percentage === 100) return "🎉 Perfect! You're a genius!";
    if (percentage >= 80) return "🌟 Excellent work!";
    if (percentage >= 60) return "👏 Good job!";
    if (percentage >= 40) return "📚 Keep learning!";
    return "💪 Practice makes perfect!";
  };

  const progress = quiz ? ((Object.keys(answers).length / quiz.length) * 100) : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-blue-50 to-purple-50 py-8 px-4">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-50 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-purple-50 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 w-48 h-48 bg-indigo-50 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div className="relative max-w-4xl mx-auto">
        {!quiz && !loading && (
          <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-200 transform hover:scale-105 transition-all duration-300">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl mb-6 shadow-lg">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-4">
                Quiz Generator
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Transform any text into an interactive quiz and test your knowledge with style
              </p>
            </div>

            <div className="space-y-6">
              <div className="relative">
                <textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  className="w-full p-6 bg-gray-50 border border-gray-300 rounded-2xl focus:ring-4 focus:ring-blue-500/50 focus:border-blue-400 transition-all duration-300 text-gray-800 placeholder-gray-500 text-lg resize-none"
                  rows="6"
                  placeholder="Paste your text here to generate an amazing quiz experience..."
                />
                <div className="absolute bottom-4 right-4 text-gray-400 text-sm">
                  {inputText.length} characters
                </div>
              </div>

              {/* Number of Questions Input */}
              <div className="flex items-center justify-center space-x-4">
                <label className="text-lg font-semibold text-gray-700">
                  Number of Questions:
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={numQuestions}
                    // i want to write 08 in the input bo

                    onChange={(e) => setNumQuestions(Math.min(10, Math.max(1, parseInt(e.target.value) || 1)))}
                    className="w-20 p-3 text-center bg-gray-50 border border-gray-300 rounded-xl focus:ring-4 focus:ring-blue-500/50 focus:border-blue-400 transition-all duration-300 text-gray-800 font-bold text-lg"
                  />
                </div>
              </div>

              <div className="text-center pt-4">
                <button
                  onClick={generateQuiz}
                  disabled={!inputText.trim()}
                  className="group relative px-12 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold text-lg rounded-2xl shadow-2xl hover:shadow-purple-500/25 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 transition-all duration-300 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <span className="relative flex items-center">
                    <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    Generate Quiz
                  </span>
                </button>
              </div>
            </div>
          </div>
        )}

        {loading && (
          <div className="bg-white rounded-3xl shadow-2xl p-12 border border-gray-200 text-center">
            <div className="flex flex-col items-center space-y-6">
              <div className="relative">
                <div className="w-24 h-24 border-4 border-blue-200/30 rounded-full"></div>
                <div className="w-24 h-24 border-4 border-blue-500 border-t-transparent rounded-full animate-spin absolute top-0"></div>
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-gray-800">Generating Your Quiz</h3>
                <p className="text-gray-600">Analyzing text and creating questions...</p>
                <div className="flex space-x-1 justify-center">
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce delay-100"></div>
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce delay-200"></div>
                </div>
              </div>
            </div>
          </div>
        )}

        {quiz && !showResults && (
          <div className="space-y-6">
            {/* Progress bar */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-lg">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-gray-800">Quiz Progress</h2>
                <span className="text-gray-600 font-semibold">{Object.keys(answers).length}/{quiz.length} answered</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-green-400 to-blue-500 rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>

            {/* Quiz navigation */}
            <div className="bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden">
              <div className="p-8">
                <div className="flex justify-between items-center mb-6">
                  <div className="flex space-x-2">
                    {quiz.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentQuestion(index)}
                        className={`w-10 h-10 rounded-full font-bold text-sm transition-all duration-300 ${index === currentQuestion
                            ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg'
                            : answers[index]
                              ? 'bg-green-500 text-white'
                              : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                          }`}
                      >
                        {index + 1}
                      </button>
                    ))}
                  </div>

                  {Object.keys(answers).length === quiz.length && (
                    <button
                      onClick={handleSubmit}
                      className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold rounded-2xl shadow-lg hover:shadow-green-500/25 transform hover:scale-105 transition-all duration-300 animate-pulse"
                    >
                      🎯 Submit Quiz
                    </button>
                  )}
                </div>

                {/* Current question */}
                <div className="space-y-6">
                  <div className="text-center">
                    <span className="inline-block px-4 py-2 bg-gradient-to-r from-purple-100 to-blue-100 rounded-full text-purple-700 text-sm font-semibold mb-4">
                      Question {currentQuestion + 1} of {quiz.length}
                    </span>
                    <h3 className="text-2xl font-bold text-gray-800 mb-6 leading-relaxed">
                      {quiz[currentQuestion].question}
                    </h3>
                  </div>

                  <div className="grid gap-4">
                    {quiz[currentQuestion].options.map((opt, i) => {
                      const isSelected = answers[currentQuestion] === opt;

                      return (
                        <button
                          key={i}
                          onClick={() => handleAnswer(currentQuestion, opt)}
                          className={`p-6 rounded-2xl text-left font-medium transition-all duration-300 transform hover:scale-102 ${isSelected
                              ? 'bg-gradient-to-r from-purple-100 to-blue-100 border-2 border-blue-400 text-purple-800 shadow-lg'
                              : 'bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200 hover:border-gray-300'
                            }`}
                        >
                          <span className="text-lg">{opt}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Navigation buttons */}
                  <div className="flex justify-between items-center pt-6">
                    <button
                      onClick={prevQuestion}
                      disabled={currentQuestion === 0}
                      className="flex items-center px-6 py-3 bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed text-gray-700 rounded-xl transition-all duration-300"
                    >
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                      Previous
                    </button>

                    <button
                      onClick={nextQuestion}
                      disabled={currentQuestion === quiz.length - 1}
                      className="flex items-center px-6 py-3 bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed text-gray-700 rounded-xl transition-all duration-300"
                    >
                      Next
                      <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {showResults && (
          <div className="space-y-6">
            {/* Results header */}
            <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-3xl p-8 border border-gray-200 shadow-lg text-center">
              <div className={`text-8xl font-bold mb-4 transition-all duration-1000 ${animateScore ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`}>
                <span className="bg-gradient-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent">
                  {calculateScore()}/{quiz.length}
                </span>
              </div>
              <h2 className="text-3xl font-bold text-gray-800 mb-2">Quiz Complete!</h2>
              <p className="text-2xl text-gray-600 mb-6">{getScoreMessage()}</p>
              <button
                onClick={handleReset}
                className="px-10 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold text-lg rounded-2xl shadow-2xl hover:shadow-purple-500/25 transform hover:scale-105 transition-all duration-300"
              >
                🔄 Try Another Quiz
              </button>
            </div>

            {/* Detailed results */}
            <div className="space-y-4">
              {quiz.map((q, index) => {
                const userAnswer = answers[index];
                const correctAnswer = q.answer;
                const isCorrect = userAnswer && userAnswer.startsWith(correctAnswer);

                return (
                  <div key={index} className="bg-white rounded-2xl p-6 border border-gray-200 shadow-lg transform hover:scale-102 transition-all duration-300">
                    <div className="flex items-start space-x-4">
                      <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-bold text-white ${isCorrect ? 'bg-green-500' : 'bg-red-500'
                        }`}>
                        {isCorrect ? '✓' : '✗'}
                      </div>
                      <div className="flex-1">
                        <h4 className="text-lg font-semibold text-gray-800 mb-2">
                          Question {index + 1}: {q.question}
                        </h4>
                        <div className="space-y-2">
                          <p className="text-gray-600">
                            <span className="font-medium">Your answer:</span> {userAnswer || 'Not answered'}
                          </p>
                          {!isCorrect && (
                            <p className="text-green-600">
                              <span className="font-medium">Correct answer:</span> {q.options.find(opt => opt.startsWith(correctAnswer))}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Quiz;