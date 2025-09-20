import React from 'react';
import { Sparkles, Zap, FileText, Youtube, Brain, BarChart, Shield, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-blue-50 to-purple-50 flex flex-col items-center px-4 py-12">
      {/* Hero Section */}
      <div className="bg-white bg-opacity-90 rounded-3xl shadow-2xl p-10 max-w-4xl w-full text-center border border-blue-100 mb-16">
        <div className="flex flex-col items-center mb-6">
          <div className="p-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mb-4 shadow-lg">
            <Sparkles className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
            Welcome to AI Summarizer Pro
          </h1>
          <p className="text-lg text-gray-700 max-w-xl">
            Transform lengthy content into concise, meaningful summaries and interactive quizzes with the power of advanced AI. 
            Summarize text, PDFs, YouTube videos, and test your knowledge instantly!
          </p>
        </div>
        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
          <Link to="/" className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold shadow hover:bg-blue-700 transition-all">Start Summarizing</Link>
          <Link to="/quiz" className="px-6 py-3 bg-purple-600 text-white rounded-xl font-semibold shadow hover:bg-purple-700 transition-all">Try Quiz Generator</Link>
          <Link to="/whiteboard" className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-semibold shadow hover:bg-indigo-700 transition-all">AI Whiteboard</Link>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-6xl w-full mb-16">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Powerful Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-blue-100">
            <div className="p-3 bg-blue-100 rounded-lg w-12 h-12 flex items-center justify-center mb-4">
              <FileText className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Document Summarization</h3>
            <p className="text-gray-600">Upload PDFs, Word documents, or text and get concise summaries in seconds.</p>
          </div>
          
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-purple-100">
            <div className="p-3 bg-purple-100 rounded-lg w-12 h-12 flex items-center justify-center mb-4">
              <Youtube className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Video Summaries</h3>
            <p className="text-gray-600">Extract key points from YouTube videos without watching the entire content.</p>
          </div>
          
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-indigo-100">
            <div className="p-3 bg-indigo-100 rounded-lg w-12 h-12 flex items-center justify-center mb-4">
              <Brain className="w-6 h-6 text-indigo-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Smart Quiz Generation</h3>
            <p className="text-gray-600">Test your understanding with AI-generated quizzes based on your content.</p>
          </div>
          
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-blue-100">
            <div className="p-3 bg-blue-100 rounded-lg w-12 h-12 flex items-center justify-center mb-4">
              <BarChart className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Performance Analytics</h3>
            <p className="text-gray-600">Track your learning progress with detailed analytics and insights.</p>
          </div>
          
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-purple-100">
            <div className="p-3 bg-purple-100 rounded-lg w-12 h-12 flex items-center justify-center mb-4">
              <Shield className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Secure & Private</h3>
            <p className="text-gray-600">Your data is encrypted and never shared with third parties.</p>
          </div>
          
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-indigo-100">
            <div className="p-3 bg-indigo-100 rounded-lg w-12 h-12 flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-indigo-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Collaboration Tools</h3>
            <p className="text-gray-600">Share summaries and quizzes with your team or study group.</p>
          </div>
        </div>
      </div>

      {/* Whiteboard Feature Highlight */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl shadow-2xl p-10 max-w-6xl w-full text-white mb-16">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-8 md:mb-0 md:pr-8">
            <h2 className="text-3xl font-bold mb-4">AI-Powered Whiteboard</h2>
            <p className="text-indigo-100 mb-6">
              Visualize complex problems on our interactive whiteboard and let our AI analyze and solve them in real-time.
              Perfect for mathematical equations, flowcharts, diagrams, and brainstorming sessions.
            </p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-center">
                <Zap className="w-5 h-5 mr-2 text-yellow-300" />
                <span>Real-time problem solving</span>
              </li>
              <li className="flex items-center">
                <Zap className="w-5 h-5 mr-2 text-yellow-300" />
                <span>Handwriting and shape recognition</span>
              </li>
              <li className="flex items-center">
                <Zap className="w-5 h-5 mr-2 text-yellow-300" />
                <span>Step-by-step solutions</span>
              </li>
            </ul>
            <a href="/whiteboard" className="inline-block px-6 py-3 bg-white text-indigo-600 rounded-xl font-semibold shadow hover:bg-gray-100 transition-all">
              Try Whiteboard Now
            </a>
          </div>
          <div className="md:w-1/2 bg-white bg-opacity-20 rounded-2xl p-6">
            <div className="bg-white rounded-lg h-64 flex items-center justify-center text-indigo-600">
              <div className="text-center">
                <div className="mx-auto bg-indigo-100 rounded-full p-3 w-16 h-16 flex items-center justify-center mb-3">
                  <Sparkles className="w-8 h-8" />
                </div>
                <p className="font-semibold">Interactive Whiteboard Preview</p>
                <p className="text-sm mt-2">Draw, write, or upload images to get AI solutions</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="max-w-4xl w-full mb-16">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">What Our Users Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-blue-100">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                <span className="font-semibold text-blue-600">JD</span>
              </div>
              <div>
                <h4 className="font-semibold">John Doe</h4>
                <p className="text-sm text-gray-500">Research Scientist</p>
              </div>
            </div>
            <p className="text-gray-600">
              "This tool has revolutionized how I consume research papers. I can now quickly grasp the key points of multiple studies in the time it used to take me to read one."
            </p>
          </div>
          
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-purple-100">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mr-4">
                <span className="font-semibold text-purple-600">AS</span>
              </div>
              <div>
                <h4 className="font-semibold">Alice Smith</h4>
                <p className="text-sm text-gray-500">University Student</p>
              </div>
            </div>
            <p className="text-gray-600">
              "The quiz generator is a game-changer for exam preparation. It creates personalized tests based on my study materials, helping me identify knowledge gaps effectively."
            </p>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-white bg-opacity-90 rounded-3xl shadow-xl p-10 max-w-4xl w-full text-center border border-blue-100 mb-16">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Ready to Boost Your Productivity?</h2>
        <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
          Join thousands of students, professionals, and lifelong learners who are using AI Summarizer Pro to work smarter, not harder.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a href="/signup" className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold shadow hover:from-blue-700 hover:to-purple-700 transition-all">
            Get Started Free
          </a>
          <a href="/demo" className="px-6 py-3 border border-blue-600 text-blue-600 rounded-xl font-semibold hover:bg-blue-50 transition-all">
            Watch Demo
          </a>
        </div>
      </div>

      <footer className="mt-12 text-gray-400 text-sm">
        &copy; {new Date().getFullYear()} AI Summarizer Pro. All rights reserved.
      </footer>
    </div>
  );
};

export default Home;