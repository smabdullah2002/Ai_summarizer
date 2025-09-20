import React, { useState } from "react";
import { FileText, Youtube, Upload, Clock, CheckCircle, Copy, Download, Sparkles } from "lucide-react";
import { saveSummary } from './api/summaries';
import axios from "axios";


const API_BASE = "http://localhost:8000";

function Summarizer() {
  const [text, setText] = useState("");
  const [pdf, setPdf] = useState(null);
  const [youtube, setYoutube] = useState("");
  const [summary, setSummary] = useState("");
  const [loadingText, setLoadingText] = useState(false);
  const [loadingPDF, setLoadingPDF] = useState(false);
  const [loadingYT, setLoadingYT] = useState(false);
  const [activeTab, setActiveTab] = useState("text");
  const [copied, setCopied] = useState(false);

  const handleTextSummarize = async () => {
    if (!text.trim()) {
      alert("Please enter some text to summarize");
      return;
    }
    setLoadingText(true);
    setSummary("");
    try {
      const formData = new FormData();
      formData.append("text", text);
      const res = await axios.post(`${API_BASE}/summarize-text`, formData);
      setSummary(res.data.summary);
    } catch (err) {
      alert("Oops! Something went wrong while summarizing your text. Please try again.");
      console.error(err);
    } finally {
      setLoadingText(false);
    }
  };

  const handlePDFSummarize = async () => {
    if (!pdf) {
      alert("Please upload a PDF file first");
      return;
    }
    setLoadingPDF(true);
    setSummary("");
    try {
      const formData = new FormData();
      formData.append("file", pdf);
      const res = await axios.post(`${API_BASE}/summarize-pdf`, formData);
      setSummary(res.data.summary);
    } catch (err) {
      alert("Unable to process your PDF. Please make sure it's a valid PDF file and try again.");
      console.error(err);
    } finally {
      setLoadingPDF(false);
    }
  };

 const handleYouTubeSummarize = async () => {
  if (!youtube.trim()) {
    alert("Please enter a YouTube video URL");
    return;
  }
  setLoadingYT(true);
  setSummary("");
  try {
    const res = await axios.post(`${API_BASE}/summarize-youtube`, {
    url: youtube,
});
    setSummary(res.data.summary);
  } catch (err) {
    alert("Failed to summarize YouTube video. Please check the URL and try again.");
    console.error(err);
  } finally {
    setLoadingYT(false);
  }
};

  const handleCopySummary = () => {
    navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadSummary = () => {
    const element = document.createElement("a");
    const file = new Blob([summary], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = "ai-summary.txt";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleSaveSummary = async () => {
    try {
      await saveSummary(text, summary);
      alert('Summary saved to history!');
    } catch (err) {
      alert('Failed to save summary.');
    }
  };

  const isAnyLoading = loadingText || loadingPDF || loadingYT;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-blue-50 to-purple-50">
      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Welcome Section */}
        <div className="text-center mb-8">
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Transform lengthy content into concise, meaningful summaries with the power of advanced AI
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-2xl p-1 shadow-lg border border-gray-100">
            <div className="flex gap-1">
              {[
                { id: "text", label: "Text", icon: FileText, color: "blue" },
                { id: "pdf", label: "PDF", icon: Upload, color: "green" },
                { id: "youtube", label: "YouTube", icon: Youtube, color: "red" },
  
              ].map(({ id, label, icon: Icon, color }) => (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                    activeTab === id
                      ? `bg-gradient-to-r from-${color}-500 to-${color}-600 text-white shadow-md transform scale-105`
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Content Cards */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 mb-8 transition-all duration-300 hover:shadow-2xl">
          {/* Text Summarizer */}
          {activeTab === "text" && (
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <FileText className="w-5 h-5 text-blue-600" />
                </div>
                <h2 className="text-2xl font-semibold text-gray-800">Text Summarizer</h2>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Paste your text here
                  </label>
                  <textarea
                    placeholder="Enter the text you'd like to summarize... (articles, documents, notes, etc.)"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 resize-none"
                    rows={8}
                  />
                  <div className="text-right text-sm text-gray-500 mt-1">
                    {text.length} characters
                  </div>
                </div>
                
                <button
                  onClick={handleTextSummarize}
                  disabled={loadingText || !text.trim()}
                  className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl hover:from-blue-600 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center gap-2 transform hover:-translate-y-0.5"
                >
                  {loadingText ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Summarizing...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      Summarize Text
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* PDF Summarizer */}
          {activeTab === "pdf" && (
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Upload className="w-5 h-5 text-green-600" />
                </div>
                <h2 className="text-2xl font-semibold text-gray-800">PDF Summarizer</h2>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Upload PDF document
                  </label>
                  <div className="relative">
                    <input
                      type="file"
                      accept="application/pdf"
                      onChange={(e) => setPdf(e.target.files[0])}
                      className="hidden"
                      id="pdf-upload"
                    />
                    <label
                      htmlFor="pdf-upload"
                      className="flex items-center justify-center w-full p-8 border-2 border-dashed border-gray-300 rounded-xl hover:border-green-400 hover:bg-green-50 transition-all duration-300 cursor-pointer"
                    >
                      <div className="text-center">
                        <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-gray-600">
                          {pdf ? (
                            <span className="text-green-600 font-medium">{pdf.name}</span>
                          ) : (
                            <>Click to upload PDF or drag and drop</>
                          )}
                        </p>
                        <p className="text-sm text-gray-500 mt-1">
                          Supports PDF files up to 10MB
                        </p>
                      </div>
                    </label>
                  </div>
                </div>
                
                <button
                  onClick={handlePDFSummarize}
                  disabled={loadingPDF || !pdf}
                  className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl hover:from-green-600 hover:to-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center gap-2 transform hover:-translate-y-0.5"
                >
                  {loadingPDF ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Processing PDF...
                    </>
                  ) : (
                    <>
                      <Upload className="w-4 h-4" />
                      Summarize PDF
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* YouTube Summarizer */}
          {activeTab === "youtube" && (
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-red-100 rounded-lg">
                  <Youtube className="w-5 h-5 text-red-600" />
                </div>
                <h2 className="text-2xl font-semibold text-gray-800">YouTube Summarizer</h2>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    YouTube video URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://www.youtube.com/watch?v=..."
                    value={youtube}
                    onChange={(e) => setYoutube(e.target.value)}
                    className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-red-500 focus:ring-4 focus:ring-red-100 transition-all duration-200"
                  />
                  <p className="text-sm text-gray-500 mt-1">
                    Paste any YouTube video URL to get a summary of its content
                  </p>
                </div>
                
                <button
                  onClick={handleYouTubeSummarize}
                  disabled={loadingYT || !youtube.trim()}
                  className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl hover:from-red-600 hover:to-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center gap-2 transform hover:-translate-y-0.5"
                >
                  {loadingYT ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Processing Video...
                    </>
                  ) : (
                    <>
                      <Youtube className="w-4 h-4" />
                      Summarize YouTube
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Loading State */}
        {isAnyLoading && (
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 text-center mb-8 animate-pulse">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Clock className="w-6 h-6 text-blue-500" />
              <h3 className="text-xl font-semibold text-gray-800">Processing your content...</h3>
            </div>
            <p className="text-gray-600 mb-4">
              Our AI is working hard to create a meaningful summary for you. This may take a moment.
            </p>
            <div className="w-64 mx-auto bg-gray-200 rounded-full h-2">
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full animate-progress" style={{width: '60%'}}></div>
            </div>
          </div>
        )}

        {/* Summary Output */}
        {summary && !isAnyLoading && (
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl shadow-lg border border-blue-100 p-8 mb-8 transform transition-all duration-500">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-green-100 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-800">AI Summary</h3>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm mb-4">
              <p className="text-gray-700 leading-relaxed text-lg">{summary}</p>
            </div>
            <div className="flex justify-center gap-4">
              <button
                onClick={handleCopySummary}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-all duration-300"
              >
                {copied ? (
                  <>
                    <CheckCircle className="w-4 h-4" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy Summary
                  </>
                )}
              </button>
              <button
                onClick={handleDownloadSummary}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-purple-600 hover:text-purple-700 hover:bg-purple-50 rounded-lg transition-all duration-300"
              >
                <Download className="w-4 h-4" />
                Download
              </button>
              <button
                onClick={handleSaveSummary}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-green-600 hover:text-green-700 hover:bg-green-50 rounded-lg transition-all duration-300"
              >
                <CheckCircle className="w-4 h-4" />
                Save to History
              </button>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="text-center mt-12 text-gray-500">
          <p>Powered by Advanced AI • Made with ❤️ for productivity</p>
        </div>
      </div>

      {/* Add custom animation styles */}
      <style jsx>{`
        @keyframes progress {
          0% { width: 0%; }
          50% { width: 70%; }
          100% { width: 60%; }
        }
        .animate-progress {
          animation: progress 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}

export default Summarizer;