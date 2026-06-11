import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/axios";

export default function FeedbackRoom() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [interview, setInterview] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeedback = async () => {
      try {
        const res = await API.get(`/interview/${id}`);
        if (res.data?.success) {
          setInterview(res.data.interview);
        }
      } catch (err) {
        console.error("Error fetching performance analytics:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeedback();
  }, [id]);

  if (loading) {
    return (
      <div className="h-screen bg-slate-950 text-white flex items-center justify-center font-mono text-xs tracking-widest animate-pulse">
        COMPILING SEMANTIC AI ANALYTICS REPORT...
      </div>
    );
  }

  if (!interview) {
    return (
      <div className="h-screen bg-slate-950 text-white flex flex-col items-center justify-center">
        <p className="text-sm text-slate-400 font-mono">Report data context lost or expired.</p>
        <button onClick={() => navigate("/dashboard")} className="mt-4 bg-purple-600 px-4 py-2 rounded-xl text-xs uppercase font-bold">
          Go Dashboard
        </button>
      </div>
    );
  }

  // Score badge design conditional logic
  const getScoreColor = (score) => {
    if (score >= 80) return "text-emerald-400 bg-emerald-500/10 border-emerald-500/20";
    if (score >= 50) return "text-amber-400 bg-amber-500/10 border-amber-500/20";
    return "text-red-400 bg-red-500/10 border-red-500/20";
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans p-4 md:p-8 pb-16">
      
      {/* HEADER SECTION */}
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 border-b border-slate-900 pb-6">
        <div>
          <span className="text-[10px] font-mono tracking-widest text-purple-400 uppercase bg-purple-600/10 px-2.5 py-1 rounded-md border border-purple-500/20">
            Performance Review Matrix
          </span>
          <h1 className="text-2xl md:text-3xl font-black tracking-wide mt-2 capitalize text-white">
            {interview.jobRole} <span className="text-slate-500 text-lg font-medium">({interview.experience} Yrs Exp)</span>
          </h1>
          <p className="text-xs text-slate-400 font-mono mt-1">Session Reference Index: {interview._id}</p>
        </div>
        <button
          onClick={() => navigate("/dashboard")}
          className="bg-purple-600 hover:bg-purple-500 text-slate-950 font-black text-xs px-5 py-3 rounded-xl uppercase tracking-wider transition active:scale-95 cursor-pointer shadow-lg shadow-purple-950/30"
        >
          🚀 Back to Dashboard
        </button>
      </div>

      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* OVERALL PERFORMANCE CARD */}
        <div className="bg-slate-900/30 border border-slate-900 p-6 rounded-3xl flex flex-col items-center justify-center text-center backdrop-blur-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-purple-600/10 rounded-full blur-2xl pointer-events-none"></div>
          <p className="text-[10px] font-mono uppercase text-slate-500 tracking-widest mb-2">Overall Score</p>
          <div className={`text-5xl font-black font-mono tracking-tighter ${interview.overallScore >= 75 ? "text-emerald-400" : "text-amber-400"}`}>
            {interview.overallScore}%
          </div>
          <p className="text-xs text-slate-400 mt-2 font-medium">
            {interview.overallScore >= 75 ? "Corporate Grade Ready! 🔥" : "Needs Conceptual Deep-Dive"}
          </p>
        </div>

        {/* METRICS METADATA BANNER */}
        <div className="md:col-span-2 bg-slate-900/20 border border-slate-900 p-6 rounded-3xl flex flex-col justify-center">
          <h3 className="text-xs font-mono uppercase tracking-widest text-slate-400 mb-2">AI Summary Evaluation</h3>
          <p className="text-sm text-slate-300 leading-relaxed font-serif italic">
            "{interview.feedback || "AI Workspace evaluation complete. Detailed metrics log established successfully below."}"
          </p>
        </div>
      </div>

      {/* INDIVIDUAL QUESTIONS CRITIQUE LAYER */}
      <div className="max-w-4xl mx-auto space-y-6">
        <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-slate-500 mb-2">
          Granular Question Breakdown & AI Critique
        </h2>

        {interview.questions?.map((q, index) => (
          <div key={q._id || index} className="bg-slate-900/40 border border-slate-900 rounded-3xl p-5 md:p-6 space-y-4 backdrop-blur-md relative">
            
            {/* Question Top Header */}
            <div className="flex justify-between items-start gap-4 border-b border-slate-950 pb-3">
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-slate-500 font-bold uppercase">Question Vector #{index + 1}</span>
                <h4 className="text-sm md:text-base font-bold text-white leading-relaxed">{q.question}</h4>
              </div>
              <div className={`text-xs font-mono font-black border px-3 py-1 rounded-xl shrink-0 ${getScoreColor(q.score)}`}>
                Score: {q.score}/100
              </div>
            </div>

            {/* Candidate Answer Box */}
            <div className="space-y-1">
              <p className="text-[10px] font-mono font-bold uppercase text-amber-500/70 tracking-wider">Your Speech/Text Response:</p>
              <div className="bg-slate-950/60 border border-slate-900/60 p-3 rounded-xl text-xs md:text-sm text-slate-300 font-mono leading-relaxed max-h-32 overflow-y-auto">
                {q.userAnswer || <span className="text-red-500 italic">No response captured or blank timeout simulation.</span>}
              </div>
            </div>

            {/* AI Expected Pointer */}
            <div className="space-y-1">
              <p className="text-[10px] font-mono font-bold uppercase text-purple-400/70 tracking-wider">Ideal Reference Answer Layout:</p>
              <div className="bg-purple-950/10 border border-purple-900/20 p-3 rounded-xl text-xs text-slate-400 font-mono leading-relaxed">
                {q.answer || "Standard context framework specification pointer."}
              </div>
            </div>

            {/* Gemini Critical Review Feedback */}
            <div className="bg-slate-950/40 border border-slate-900 p-3.5 rounded-2xl flex gap-3 items-start">
              <span className="text-xl shrink-0 mt-0.5">🧠</span>
              <div className="space-y-0.5">
                <p className="text-[10px] font-mono uppercase text-slate-500 tracking-wider font-bold">Gemini Strategic Critique</p>
                <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                  {q.feedback || "No validation criteria anomalies recorded."}
                </p>
              </div>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}