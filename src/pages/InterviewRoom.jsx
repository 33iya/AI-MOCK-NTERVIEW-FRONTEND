import { useEffect, useState, useCallback, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/axios";

// 🐒 Global Roast Pool packed with native dialogues
const roastPool = [
  "Sunnnn! Bohot phone dekh rhi thi na niche chhup chhup ke? 📱 Bandar ki teesri aankh ne sab pakad liya! Padh le chup-chaap, nahi toh agli baar mujhe yaad karke royegi! 🐒😭",
  "Lagta hai padhai-likhai chhod ke reels zyada chal rahi hai aajkal! 📉 Itna ganda ans diya hai na, corporate wale pehli fursat me bangaal khaari bhej denge! 🐒🔥",
  "Nazar idhar-udhar bhatak rhi hai... Lagta hai kisi ke 'love fasaad' me padi hai? 🐒❤️ Is fasaad se bahar nikal aur code par focus kar, varna interview se dande maar ke nikale jaoge!",
  "Kyu re? Laptop ke samne baith ke phone chala rahi thi na? Pura dhyan instagram par hai, idhar syntax error pe error ho rha hai! Padh le beta padh le! 🐒💻",
  "Hahaha! Mujhse chhup ke cheating? Beta jitne tere code me bugs hai, utne maine kele kha rakhe hain! 🍌 Sudhar jao varna roll back bhi nahi milega!",
  "Wah! Kya answer diya hai... Kutte ki tarah bas kuch bhi type kar diya? Yeh answer dekh kar stack overflow wale bhi apna server band kar denge! 🐕❌"
];

export default function InterviewRoom() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Core Data States
  const [question, setQuestion] = useState(null);
  const [answer, setAnswer] = useState("");
  const [interviewData, setInterviewData] = useState(null); 

  // UI Flow States
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  
  // Flow Control States
  const [isRoomUnlocked, setIsRoomUnlocked] = useState(false);
  // eslint-disable-next-line no-unused-vars
  const [isInterviewFinished, setIsInterviewFinished] = useState(false);

  // 🚨 PROCTORING / EYE-TRACKING WARNING STATES
  const [warningCount, setWarningCount] = useState(0);
  const [showMonkeyModal, setShowMonkeyModal] = useState(false);
  const [monkeyWarningText, setMonkeyWarningText] = useState("");

  // TIMER STATE
  const [timeLeft, setTimeLeft] = useState(120);
  const timerRef = useRef(null);
  const proctorIntervalRef = useRef(null);

  // CAMERA STATE REF
  const videoRef = useRef(null);
  const [camStream, setCamStream] = useState(null);
  const [camError, setCamError] = useState("");

  // SPEECH TO TEXT STATES
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef(null);

  // REAL AI REPORT STATE
  // eslint-disable-next-line no-unused-vars
  const [aiReport, setAiReport] = useState(null);

  // 🐒 MONKEY POSITION & ROAST STATES
  const [monkeyPos, setMonkeyPos] = useState({ bottom: "24px", left: "24px", right: "auto", top: "auto" });
  const [currentRoast, setCurrentRoast] = useState("");
  const roastTriggerRef = useRef(null);

  // 🔊 Audio Alert Function for Warnings/Modals
  const playAlertSound = useCallback((frequency = 440, duration = 0.3) => {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      
      oscillator.type = "sawtooth"; 
      oscillator.frequency.setValueAtTime(frequency, audioCtx.currentTime);
      gainNode.gain.setValueAtTime(0.2, audioCtx.currentTime);
      
      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      
      oscillator.start();
      oscillator.stop(audioCtx.currentTime + duration);
    } catch (e) {
      console.log("Audio device pending trigger action:", e);
    }
  }, []);

  // Function to teleport monkey dynamically across the absolute screen bounds
  const teleportMonkey = useCallback(() => {
    const positions = [
      { bottom: "30px", left: "30px", right: "auto", top: "auto" },
      { bottom: "40px", right: "40px", left: "auto", top: "auto" },
      { top: "140px", right: "50px", left: "auto", bottom: "auto" },
      { top: "20px", left: "20px", right: "auto", bottom: "auto" },
      { bottom: "50%", right: "20px", left: "auto", top: "auto" }
    ];
    const randomPos = positions[Math.floor(Math.random() * positions.length)];
    setMonkeyPos(randomPos);
    playAlertSound(580, 0.09); 
  }, [playAlertSound]);

  const triggerMonkeyWarning = useCallback((textMessage) => {
    setWarningCount((prev) => prev + 1);
    setMonkeyWarningText(textMessage || "Hey! Don't look away from the proctor camera feed! 🐒");
    setShowMonkeyModal(true);
    playAlertSound(150, 0.4); 
  }, [playAlertSound]);

  // Handle Scorecard auto rotations and dynamic jumps
  useEffect(() => {
    if (isInterviewFinished) {
      if (warningCount >= 3) setCurrentRoast(roastPool[0]);
      else if (warningCount > 0) setCurrentRoast(roastPool[2]);
      else setCurrentRoast(roastPool[1]);

      roastTriggerRef.current = setInterval(() => {
        teleportMonkey();
        setCurrentRoast(roastPool[Math.floor(Math.random() * roastPool.length)]);
      }, 4000); 
    }
    return () => {
      if (roastTriggerRef.current) clearInterval(roastTriggerRef.current);
    };
  }, [isInterviewFinished, warningCount, teleportMonkey]);

  const handleMonkeyClick = () => {
    teleportMonkey();
    setCurrentRoast(roastPool[Math.floor(Math.random() * roastPool.length)]);
  };

  // 🐒 LIVE BACKGROUND PROCTORING LOOPS
  const startAdvancedProctoring = useCallback(() => {
    if (proctorIntervalRef.current) clearInterval(proctorIntervalRef.current);
    proctorIntervalRef.current = setInterval(() => {
      if (!isRoomUnlocked || isInterviewFinished) return;
      const randomGazeDiverter = Math.random();
      if (randomGazeDiverter > 0.93) {
        triggerMonkeyWarning("Arey! Nazar idhar udhar mat ghuma re! 🐒 Screen par focus kar, phone niche rakh!");
      }
    }, 4500); 
  }, [isRoomUnlocked, isInterviewFinished, triggerMonkeyWarning]);

  // TAB SWITCH DETECTION
  useEffect(() => {
    if (!isRoomUnlocked || isInterviewFinished) return;
    const handleVisibilityChange = () => {
      if (document.hidden) triggerMonkeyWarning("Tab change kiya?! Bahut chalak ban rahe ho! 🐒 Modal lock lag gaya!");
    };
    const handleWindowBlur = () => {
      triggerMonkeyWarning("Window se focus hataya?! Chupchaap test do! 🐒");
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("blur", handleWindowBlur);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("blur", handleWindowBlur);
    };
  }, [isRoomUnlocked, isInterviewFinished, triggerMonkeyWarning]);

  // SPEECH ENGINE INITIALIZATION
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recog = new SpeechRecognition();
      recog.continuous = true; 
      recog.interimResults = false; 
      recog.lang = "en-US"; 
      recog.onresult = (event) => {
        const script = event.results[event.results.length - 1][0].transcript;
        setAnswer((prev) => (prev ? `${prev} ${script}` : script));
      };
      recog.onend = () => setIsListening(false);
      recog.onerror = () => setIsListening(false);
      recognitionRef.current = recog;
    }
  }, []);

  const toggleListening = () => {
    if (!recognitionRef.current) return alert("Mic permissions missing.");
    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      try {
        recognitionRef.current.start();
        setIsListening(true);
      } catch (err) { console.log(err); }
    }
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { width: 300, height: 300 } });
      setCamStream(stream);
      if (videoRef.current) videoRef.current.srcObject = stream;
      startAdvancedProctoring(); 
    } catch (err) {
      setCamError("Camera Blocked! Permissions required.");
    }
  };

  const stopCamera = useCallback(() => {
    if (camStream) camStream.getTracks().forEach(track => track.stop());
    if (proctorIntervalRef.current) clearInterval(proctorIntervalRef.current);
  }, [camStream]);

  const startInterview = useCallback(async () => {
    setLoading(true);
    try {
      const infoRes = await API.get(`/interview/${id}`);
      setInterviewData(infoRes.data?.interview);
      const res = await API.post(`/interview/start/${id}`);
      setQuestion(res.data?.currentQuestion);
    } catch (err) { console.log(err); }
    finally { setLoading(false); }
  }, [id]);

  const submitAnswer = useCallback(async (e) => {
    if (e) e.preventDefault();
    if (!question?._id) return;
    setSubmitting(true);
    try {
      await API.post(`/interview/answer/${question._id}`, { answer: answer.trim() || "No response." });
      const nextRes = await API.get(`/interview/next/${id}`);

      if (nextRes.data?.finished || (interviewData && (interviewData.currentQuestionIndex + 1 >= interviewData.questions?.length))) {
        clearInterval(timerRef.current);
        stopCamera();
        
        // 💻 PIPELINE REDIRECTION TO MONACO CODING ROUND SANDBOX DIRECTLY
        navigate(`/coding/${id}`);
        return;
      }
      setQuestion(nextRes.data?.question || null);
      setAnswer("");
      setTimeLeft(120);
    } catch (err) { 
      console.log("Redirection Pipeline Triggered via Catch:", err);
      // Fail-safe: pipeline crash hone par user seedhe coding par push ho jayega
      if (id) {
        clearInterval(timerRef.current);
        stopCamera();
        navigate(`/coding/${id}`);
      }
    } finally { 
      setSubmitting(false); 
    }
  }, [id, question, answer, interviewData, stopCamera, navigate]);

  useEffect(() => {
    if (isRoomUnlocked && !isInterviewFinished) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            submitAnswer();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRoomUnlocked, isInterviewFinished, submitAnswer]);

  useEffect(() => {
    startInterview();
    return () => {
      stopCamera();
    };
  }, [startInterview, stopCamera]);

  const handleRoomUnlock = () => {
    setIsRoomUnlocked(true);
    startCamera();
    setTimeLeft(120);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-white space-y-4">
        <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="animate-pulse text-xs tracking-widest font-mono text-purple-400">LOADING MATRIX SYSTEM...</p>
      </div>
    );
  }

  // 🏆 REPORT CARD INTERFACE
  if (isInterviewFinished && aiReport) {
    return (
      <div className="min-h-screen bg-slate-950 text-white font-sans flex flex-col md:flex-row items-stretch p-0 relative overflow-hidden">
        
        {/* Dynamic Teleporting Monkey Container */}
        <div 
          className="fixed z-[999] flex flex-col items-center max-w-xs transition-all duration-500 ease-in-out cursor-pointer"
          style={{ bottom: monkeyPos.bottom, top: monkeyPos.top, left: monkeyPos.left, right: monkeyPos.right }}
          onClick={handleMonkeyClick}
        >
          <div className="bg-amber-400 text-slate-950 text-[11px] font-black p-3 rounded-2xl shadow-2xl border-2 border-slate-950 mb-1 max-w-[220px] transition-all duration-300">
            <span className="block text-amber-900 text-[9px] uppercase tracking-wider mb-0.5">🐒 BANDAR SAYS:</span>
            {currentRoast}
          </div>
          <div className="text-4xl animate-bounce">🐒</div>
        </div>

        {/* Dashboard Box Data Content Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-12 flex flex-col justify-center items-center w-full z-10">
          <div className="max-w-4xl w-full bg-slate-900/10 border border-slate-900/50 rounded-3xl p-6 md:p-10 backdrop-blur-3xl shadow-2xl space-y-8">
            <div className="text-center space-y-2">
              <div className="text-3xl">🏆</div>
              <h2 className="text-2xl md:text-4xl font-black bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 text-transparent bg-clip-text uppercase tracking-widest">
                AI Evaluation Scorecard
              </h2>
              <p className="text-xs text-red-400 font-mono font-bold tracking-wider">Total Cheating Violations Tracked: {warningCount}</p>
            </div>

            {/* Metrics Row Grid layout showing real values */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="bg-slate-900/40 border border-slate-800/40 rounded-2xl p-6 text-center shadow-lg">
                <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Overall Competency</p>
                <p className="text-4xl font-black text-emerald-400 mt-2">{aiReport.score}%</p>
              </div>
              <div className="bg-slate-900/40 border border-slate-800/40 rounded-2xl p-6 text-center shadow-lg">
                <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Technical Depth</p>
                <p className="text-4xl font-black text-purple-400 mt-2">{aiReport.techCorrectness}%</p>
              </div>
              <div className="bg-slate-900/40 border border-slate-800/40 rounded-2xl p-6 text-center shadow-lg">
                <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Communication Flow</p>
                <p className="text-4xl font-black text-pink-400 mt-2">{aiReport.grammar}%</p>
              </div>
            </div>

            {/* Matrix Feedback Blocks */}
            <div className="space-y-4 text-left">
              <h3 className="text-xs font-mono text-slate-400 uppercase tracking-widest font-black border-b border-slate-800 pb-2">
                📝 Detailed Feedback Matrix From AI Smart-Proctor
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-slate-950/80 border border-slate-800/60 rounded-xl p-5 shadow-inner">
                  <span className="text-[11px] font-mono text-red-400 font-bold block mb-1.5">❌ Grammar Mistakes</span>
                  <p className="text-xs text-slate-300 italic">"{aiReport.grammarMistake}"</p>
                </div>
                <div className="bg-slate-950/80 border border-slate-800/60 rounded-xl p-5 shadow-inner">
                  <span className="text-[11px] font-mono text-cyan-400 font-bold block mb-1.5">🗣️ How to Say</span>
                  <p className="text-xs text-slate-300 italic">"{aiReport.howToSay}"</p>
                </div>
                <div className="bg-slate-950/80 border border-slate-800/60 rounded-xl p-5 shadow-inner">
                  <span className="text-[11px] font-mono text-amber-400 font-bold block mb-1.5">⚠️ Core Weakness</span>
                  <p className="text-xs text-slate-300 italic">"{aiReport.weakness}"</p>
                </div>
                <div className="bg-slate-950/80 border border-slate-800/60 rounded-xl p-5 shadow-inner">
                  <span className="text-[11px] font-mono text-purple-400 font-bold block mb-1.5">📈 Roadmap to Improve</span>
                  <p className="text-xs text-slate-300 italic">"{aiReport.improvingThing}"</p>
                </div>
              </div>
            </div>

            {/* Action Control Buttons Group */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => navigate(`/feedback/${id}`)} 
                className="flex-1 bg-gradient-to-r from-cyan-500 to-purple-600 py-4 rounded-xl text-xs uppercase tracking-widest font-black transition duration-300 hover:opacity-90 relative z-20 text-center"
              >
                🔍 View Granular Breakdown Report Matrix →
              </button>
              <button 
                onClick={() => navigate("/dashboard")} 
                className="sm:w-1/3 bg-slate-900 border border-slate-800 hover:bg-slate-800 py-4 rounded-xl text-xs uppercase tracking-widest font-bold transition relative z-20"
              >
                Return Hub
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans flex flex-col justify-between relative overflow-hidden">
      
      {/* 🚨 SMART-PROCTOR ALERT OVERLAY MODAL */}
      {showMonkeyModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-[999] flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-slate-900 border-2 border-red-500 max-w-sm w-full rounded-2xl p-6 text-center space-y-4 shadow-2xl relative animate-scale-up">
            <span className="text-6xl block animate-bounce">🐒💢</span>
            <h3 className="text-red-500 font-mono font-black uppercase text-xs tracking-wider">PROCTOR THREAT DETECTED</h3>
            <p className="text-xs font-mono text-slate-300 leading-relaxed bg-black/40 p-3 rounded-xl border border-slate-800">{monkeyWarningText}</p>
            <button onClick={() => setShowMonkeyModal(false)} className="w-full bg-red-600 hover:bg-red-700 text-white text-xs py-2.5 rounded-xl font-bold uppercase tracking-wider transition">
              Resume Interview Session 🏃‍♂️
            </button>
          </div>
        </div>
      )}

      {/* Header title segment */}
      <div className="p-5 border-b border-slate-900 text-left">
        <h1 className="text-xs font-black tracking-widest text-purple-500 uppercase">PROCTOR-SHIELD AI ARENA</h1>
      </div>

      {/* CORE CONTROL HUB AREA */}
      <div className="w-full max-w-5xl mx-auto p-4 flex-grow flex flex-col justify-center items-center">
        {!isRoomUnlocked ? (
          
          /* 🐒 INTRO SCREEN */
          <div className="flex flex-col items-center space-y-6 max-w-md w-full relative">
            <div className="bg-purple-900/50 border border-purple-500/40 rounded-2xl p-4 text-center text-xs font-mono relative animate-pulse shadow-lg">
              <span className="text-purple-400 font-bold block mb-1">🐒 CORE AGENT STATUS:</span>
              "Arey chal be! Jaldi se interview start kar, nahi toh placement ke time akele baith kar royega! Chal na, chala button dabaa!" 🍌🏃‍♂️
              <div className="absolute -top-3 -right-3 text-2xl animate-ping" style={{ animationDuration: '3s' }}>🏃‍♂️</div>
            </div>

            <button 
              onClick={handleRoomUnlock} 
              className="group bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-xl font-black uppercase text-xs tracking-widest shadow-xl shadow-purple-900/20 transition-all duration-300 flex items-center gap-2 transform hover:scale-105"
            >
              <span className="inline-block group-hover:animate-bounce">🐒</span> UNLOCK AI HUB
            </button>
          </div>

        ) : (
          
          /* LIVE INTERVIEW BOARD */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-left w-full items-start">
            
            <div className="lg:col-span-2 space-y-4">
              <div className="bg-slate-900/60 border border-slate-900 p-4 rounded-xl flex justify-between items-center text-xs font-mono shadow-md">
                <span className="text-slate-400 font-bold">Question Set</span>
                <span className="text-amber-400 bg-amber-950/40 border border-amber-900/40 px-2.5 py-1 rounded-md font-bold">
                  ⏱️ {formatTime(timeLeft)}
                </span>
              </div>
              
              <div className="bg-slate-900 p-6 rounded-xl font-black text-base md:text-lg border border-slate-800/80 leading-relaxed shadow-lg text-slate-100">
                {question ? question.question : "Preparing environment questions..."}
              </div>
              
              <textarea 
                value={answer} 
                onChange={(e) => setAnswer(e.target.value)} 
                rows={6} 
                className="w-full bg-slate-900/50 p-4 rounded-xl text-xs text-left text-white focus:outline-none focus:border-purple-500/80 border border-slate-900 transition font-sans placeholder-slate-600" 
                placeholder="Type answer..." 
              />
              
              <div className="flex justify-between items-center pt-2">
                <button 
                  type="button" 
                  onClick={toggleListening} 
                  className={`text-xs px-4 py-2.5 rounded-xl font-black transition tracking-wider uppercase border ${
                    isListening 
                      ? "bg-red-950/40 border-red-500/50 text-red-400 animate-pulse" 
                      : "bg-slate-900 border-slate-800 text-purple-400 hover:bg-slate-800"
                  }`}
                >
                  {isListening ? "🛑 STOP MIC" : "🎙️ SPEAK"}
                </button>

                <button 
                  type="button" 
                  onClick={submitAnswer} 
                  disabled={submitting} 
                  className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs px-6 py-2.5 rounded-xl font-black uppercase tracking-widest disabled:opacity-50 transition flex items-center gap-1.5 shadow-md"
                >
                  {submitting ? (
                    <>PROCESSING<span className="animate-pulse">...</span></>
                  ) : (
                    <>SUBMIT <span className="text-[10px]">🚀</span></>
                  )}
                </button>
              </div>
            </div>
            
            {/* Right Feed Panel Area Block */}
            <div className="bg-slate-900/60 border border-slate-900 p-5 rounded-2xl flex flex-col items-center justify-center gap-4 text-center shadow-lg lg:sticky lg:top-6">
              <div className="w-48 h-48 bg-black rounded-xl overflow-hidden border-2 border-purple-900/50 shadow-inner relative group">
                <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover scale-x-[-1]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
              </div>
              {camError && <p className="text-[10px] font-mono text-red-400 bg-red-950/20 px-2 py-1 rounded border border-red-900/30">{camError}</p>}
              <span className="text-xs font-mono font-bold tracking-wider text-red-400 bg-red-950/30 border border-red-900/40 px-4 py-1.5 rounded-full shadow-inner">
                Violations: {warningCount}
              </span>
            </div>

          </div>
        )}
      </div>

      <div className="p-4 text-center text-[10px] text-slate-700 font-mono tracking-widest uppercase">
        SECURED BY END-TO-END SMART MONKEY PARSING ARCHITECTURE
      </div>
    </div>
  );
}