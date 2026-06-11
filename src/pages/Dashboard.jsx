import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

export default function Dashboard() {
  const [interviews, setInterviews] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [deletingId, setDeletingId] = useState(null); // 🗑️ State to manage specific card deletion loading
  
  // Form fields
  const [jobRole, setJobRole] = useState("");
  const [jobDesc, setJobDesc] = useState("");
  const [experience, setExperience] = useState("");
  const [numQuestions, setNumQuestions] = useState("3"); // 🎯 Baseline standard 3 ke sath

  const navigate = useNavigate();

  // Fetch interviews
  const fetchInterviews = async () => {
    try {
      const res = await API.get("/interview/user");
      if (res.data && Array.isArray(res.data)) {
        setInterviews(res.data);
      } else if (res.data?.interviews) {
        setInterviews(res.data.interviews);
      }
    } catch (err) {
      console.error("Fetch interviews error:", err);
    }
  };

  useEffect(() => {
    fetchInterviews();
  }, []);

  // 🗑️ Handle Delete Prep Room Card Safely
  const handleDeleteRoom = async (e, interviewId) => {
    e.stopPropagation(); // Stops parent container click navigation triggers
    
    const confirmDelete = window.confirm("Kya aap sach me is prep room ko delete karna chahte hain? 🐒");
    if (!confirmDelete) return;

    setDeletingId(interviewId);
    try {
      // Backend api hit
      await API.delete(`/interview/${interviewId}`);
      
      // UI update immediately without requiring full component re-fetch
      setInterviews((prev) => prev.filter((item) => item._id !== interviewId));
    } catch (err) {
      console.error("Delete room error:", err);
      alert("Room delete karne me dikkat aayi! Ek baar server dev terminal endpoints ensure karein. 🐒");
    } finally {
      setDeletingId(null);
    }
  };

  // Create new session
  const handleCreate = async (e) => {
    e.preventDefault();
    if (!jobRole || !jobDesc || !experience) {
      alert("Arey saari details bharo pehle! 🐒");
      return;
    }
    setLoading(true); 
    try {
      const res = await API.post("/interview/create", {
        jobRole,
        jobDesc,
        experience,
        numQuestions: parseInt(numQuestions), // 🚀 Backend dynamic limit
      });
      setShowModal(false);
      // Reset form
      setJobRole("");
      setJobDesc("");
      setExperience("");
      setNumQuestions("3");
      
      if (res.data?.interview?._id) {
        navigate(`/interview/${res.data.interview._id}`);
      } else {
        fetchInterviews();
      }
    } catch (err) {
      console.error(err);
      alert("Arey re! Backend se response nahi aaya. Ek baar check karo Server dev terminal chal raha hai na? 🐒");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans relative overflow-x-hidden pb-12">
      {/* Background radial glow */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-pink-600/5 rounded-full blur-[150px] pointer-events-none"></div>

      {/* TOP HEADER */}
      <div className="w-full flex justify-between items-center p-5 border-b border-slate-900 bg-slate-900/40 backdrop-blur-md sticky top-0 z-40">
        <div className="flex items-center gap-2">
          <span className="text-2xl animate-pulse">🤖</span>
          <h1 className="text-lg md:text-xl font-black tracking-wider bg-gradient-to-r from-purple-400 to-pink-500 text-transparent bg-clip-text">
            AI MOCK INTERVIEW
          </h1>
        </div>
        <button
          onClick={handleLogout}
          className="bg-red-500/10 hover:bg-red-500 border border-red-500/20 text-red-400 hover:text-white px-4 py-1.5 rounded-xl text-xs font-bold transition duration-200"
        >
          Logout
        </button>
      </div>

      {/* MAIN CONTAINER */}
      <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
        
        {/* 🐒 PERMANENT FUNNY AI BOT WELCOME BANNER */}
        <div className="w-full bg-slate-900/60 border border-purple-500/30 rounded-3xl p-6 md:p-8 text-center shadow-2xl backdrop-blur-sm relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-purple-500/10 rounded-full blur-xl pointer-events-none"></div>
          
          {/* Animated AI Floating Avatar */}
          <div className="relative w-24 h-24 mx-auto mb-4 flex items-center justify-center bg-slate-950 rounded-full border-2 border-purple-500 shadow-lg shadow-purple-500/20 animate-bounce">
            <span className="text-5xl">🤖</span>
            <span className="absolute -bottom-1 -right-1 text-2xl">🐒</span>
          </div>

          <div className="max-w-xl mx-auto">
            <h2 className="text-amber-400 font-black text-xl md:text-2xl uppercase tracking-widest mb-3">
              "Sunnnnn... Main AI hu reeeeee! 🎙️"
            </h2>
            <p className="text-sm md:text-base text-slate-300 font-medium leading-relaxed">
              Khali baithne se placements nahi milti chal! Upar ya niche diye gaye <span className="text-pink-400 font-extrabold">+ Create New Interview</span> button ko daba, aur tujhe mast real-world interview crack karna sikhata hu! 🔥
            </p>
          </div>

          <div className="mt-5 flex justify-center">
            <button
              onClick={() => setShowModal(true)}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 px-6 py-3 rounded-xl font-black text-xs md:text-sm tracking-wider uppercase shadow-xl shadow-purple-950/50 transition active:scale-95 flex items-center gap-2 border border-purple-400/20 cursor-pointer"
            >
              <span>+ Create New Interview</span>
            </button>
          </div>
        </div>

        {/* YOUR INTERVIEWS SECTION */}
        <div className="space-y-4">
          <div className="flex justify-between items-center border-b border-slate-900 pb-2">
            <h3 className="text-base font-bold text-slate-400 tracking-wide flex items-center gap-2">
              Your Active Prep Rooms 🚀 <span className="bg-slate-800 text-purple-400 text-[10px] px-2 py-0.5 rounded-full font-mono">{interviews.length}</span>
            </h3>
          </div>

          {interviews.length === 0 ? (
            <div className="p-8 text-center text-slate-600 font-medium text-xs font-mono bg-slate-900/20 rounded-2xl border border-dashed border-slate-900">
              No interview cards generated yet. Click the shiny button above to deploy your first AI dynamic session!
            </div>
          ) : (
            /* INTERVIEW LIST CARDS GRID */
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {interviews.map((item) => (
                <div
                  key={item._id}
                  className="bg-slate-900/40 border border-slate-800 hover:border-purple-500/40 p-5 rounded-2xl flex flex-col justify-between gap-4 transition duration-300 relative group"
                >
                  
                  {/* 🗑️ ABSOLUTE DELETE ICON FOR REMOVING CLUTTER */}
                  <button
                    onClick={(e) => handleDeleteRoom(e, item._id)}
                    disabled={deletingId === item._id}
                    className="absolute top-3 right-3 text-red-400 hover:text-white bg-slate-950 border border-slate-800 hover:bg-red-600/80 p-2 rounded-xl transition duration-200 z-10 flex items-center justify-center opacity-80 group-hover:opacity-100"
                    title="Delete Room"
                  >
                    {deletingId === item._id ? (
                      <div className="w-3.5 h-3.5 border-2 border-slate-400 border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3.5 h-3.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                      </svg>
                    )}
                  </button>

                  <div className="pr-8">
                    <span className="inline-block text-[10px] bg-slate-800 px-2 py-0.5 rounded-md text-slate-400 font-mono font-bold mb-2">
                      💼 {item.experience} Yrs Exp
                    </span>
                    <h4 className="text-base font-extrabold text-white group-hover:text-purple-400 transition capitalize">
                      {item.jobRole}
                    </h4>
                    <p className="text-xs text-slate-500 mt-2 line-clamp-2 italic font-mono">
                      Tech: {item.jobDesc || "General Evaluation"}
                    </p>
                  </div>

                  <button
                    onClick={() => navigate(`/interview/${item._id}`)}
                    className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs py-2.5 rounded-xl tracking-wider uppercase transition active:scale-95 flex items-center justify-center gap-1 cursor-pointer shadow-lg shadow-emerald-950/20"
                  >
                    Start Interview 🚀
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* MODAL WINDOW POPUP */}
      {showModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-md p-6 rounded-3xl space-y-4 shadow-2xl relative">
            <div>
              <h3 className="text-lg font-black text-white bg-gradient-to-r from-purple-400 to-pink-500 text-transparent bg-clip-text">
                Tell us more about your job interview
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Add details about your job role, description and years of experience.
              </p>
            </div>

            <form onSubmit={handleCreate} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Job Role / Position</label>
                <input
                  type="text"
                  placeholder="e.g. Full Stack Developer"
                  value={jobRole}
                  onChange={(e) => setJobRole(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-purple-500 rounded-xl p-3 text-sm text-white outline-none transition"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Job Description / Tech Stack (In Short)</label>
                <textarea
                  placeholder="e.g. React, Node.js, MongoDB"
                  value={jobDesc}
                  onChange={(e) => setJobDesc(e.target.value)}
                  rows={3}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-purple-500 rounded-xl p-3 text-sm text-white outline-none transition resize-none"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Years of Experience</label>
                <input
                  type="number"
                  placeholder="e.g. 2"
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-purple-500 rounded-xl p-3 text-sm text-white outline-none transition"
                  required
                  min="0"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Number of Questions</label>
                <select
                  value={numQuestions}
                  onChange={(e) => setNumQuestions(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-purple-500 rounded-xl p-3 text-sm text-white outline-none transition cursor-pointer"
                >
                  <option value="3">3 Questions (Quick Practice)</option>
                  <option value="5">5 Questions (Standard Round)</option>
                  <option value="10">10 Questions (Deep Dive Technical)</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-400 px-4 py-2.5 rounded-xl text-xs font-bold transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-purple-600 hover:bg-purple-500 text-white px-5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-1 disabled:opacity-50"
                >
                  {loading ? "Generating..." : "Start Interview"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}