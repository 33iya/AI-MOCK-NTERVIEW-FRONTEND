import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import InterviewRoom from "./pages/InterviewRoom"; 
import FeedbackRoom from "./pages/FeedbackRoom"; // ✅ Added Feedback Page
import CodingRoom from "./pages/CodingRoom";     // ✅ Added Technical Coding Round Sandbox

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        
        {/* 🚀 Dono paths par aapka upgraded Bandar wala room hi khulega */}
        <Route path="/start/:id" element={<InterviewRoom />} />
        <Route path="/interview/:id" element={<InterviewRoom />} />
        
        {/* 💻 Technical Coding Round Sandbox Component Route */}
        <Route path="/coding/:id" element={<CodingRoom />} />

        {/* 📊 Premium Analytics Matrix Route */}
        <Route path="/feedback/:id" element={<FeedbackRoom />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;