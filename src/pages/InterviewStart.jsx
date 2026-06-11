import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axios";

export default function InterviewRoom() {
  const { id } = useParams();

  const [question, setQuestion] = useState(null);
  const [answer, setAnswer] = useState("");

  useEffect(() => {
    const startInterview = async () => {
      try {
        const res = await API.post(`/interview/start/${id}`);
        setQuestion(res.data.currentQuestion);
      } catch (err) {
        console.log(err);
      }
    };

    startInterview();
  }, [id]); // ✅ ONLY id dependency

  const submitAnswer = async () => {
    await API.post(`/interview/answer/${question._id}`, {
      answer,
    });

    setAnswer("");
  };

  return (
    <div>
      <h2>AI Interview Room</h2>
      <h3>{question?.question}</h3>

      <textarea
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
      />

      <button onClick={submitAnswer}>Submit</button>
    </div>
  );
}