import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import api from "../services/api";

function Exam() {
    const student = JSON.parse(localStorage.getItem("student"));
    const navigate = useNavigate();


    const [questions, setQuestions] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [answers, setAnswers] = useState({});
    const [examInfo, setExamInfo] = useState(null);
    const [timeLeft, setTimeLeft] = useState(0);



    useEffect(() => {
        fetchQuestions();
    }, []);

    const fetchQuestions = async () => {
        try {
            const response = await api.get(
                `/exam-questions?student_id=${student.id}&program_id=${student.program_id}`
            );

            setQuestions(response.data.questions);
            setExamInfo(response.data.exam_info);
            setTimeLeft(response.data.exam_info.time_left_seconds);

        } catch (error) {
            console.error(error);
        }
    };

    const formatTime = () => {
        const hrs = Math.floor(timeLeft / 3600);
        const mins = Math.floor((timeLeft % 3600) / 60);
        const secs = timeLeft % 60;
        return `${hrs}h : ${mins}m : ${secs}s`;
    };

    const handleOptionSelect = (option) => {
        setAnswers({ ...answers, [currentIndex]: option });
    };

    const currentQuestion = questions[currentIndex];

    const submitExam = async () => {
        try {

            await api.post("/submit-exam", {
                student_id: student.id,
                answers: answers
            });

            navigate("/thank-you");

        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {

        if (!timeLeft) return;

        const timer = setInterval(() => {

            setTimeLeft((prev) => {

                if (prev <= 1) {
                    clearInterval(timer);

                    Swal.fire({
                        title: "Time Up!",
                        text: "Your exam time has ended. Submitting exam.",
                        icon: "warning",
                        confirmButtonText: "OK"
                    }).then(() => {
                        submitExam();
                    });

                    return 0;
                }

                return prev - 1;
            });

        }, 1000);

        return () => clearInterval(timer);

    }, [timeLeft]);

    return (
        <div className="container-fluid p-3">

            {/* 🔵 TOP INFO PANEL */}
            <div className="card mb-3 shadow-sm">
                <div className="card-body d-flex justify-content-between align-items-center">

                    <div className="d-flex align-items-center">
                        <img
                            src={student.photo}
                            alt="student"
                            width="95"
                            height="95"
                            className="rounded me-3"
                        />
                        <div>
                            <div><strong>Enrolment no:</strong> {student.student_id}</div>
                            <div><strong>Name:</strong> {student.first_name} {student.last_name}</div>
                            <div><strong>Program:</strong> {student.program}</div>
                            <div><strong>Session:</strong> {student.session}</div>
                        </div>
                    </div>

                    <div>
                        <div><strong>Semester:</strong> {student.semester}</div>
                        <div><strong>Total Questions:</strong> {questions.length}</div>
                        <div><strong>Atmp. Questions:</strong> {Object.keys(answers).length}</div>
                        <div><strong>Lab No:</strong></div>
                    </div>

                    <div className="text-end">
                        <div><strong>Exam Date: </strong>{examInfo?.exam_date || "-"}</div>
                        <div><strong>Start Time: </strong>{examInfo?.start_time || "-"}</div>
                        <div><strong>Time Allowed: </strong>{examInfo?.time_allowed || "-"}</div>
                        <div><strong>Time Left: </strong>{formatTime()}</div>

                    </div>

                </div>
            </div>

            {/* 🔵 MAIN QUESTION AREA */}
            <div className="row">

                {/* LEFT SIDE QUESTION */}
                <div className="col-md-9">
                    <div className="card shadow-sm">
                        <div className="card-body">

                            {currentQuestion && (
                                <>
                                    <h6
                                        className="mb-3"
                                        dangerouslySetInnerHTML={{
                                            __html: `Q${currentIndex + 1}. ${currentQuestion.question}`
                                        }}
                                    ></h6>

                                    {currentQuestion.options.map((opt, index) => (
                                        <div className="form-check mb-2" key={index}>
                                            <input
                                                className="form-check-input"
                                                type="radio"
                                                name="option"
                                                checked={answers[currentIndex] === opt}
                                                onChange={() => handleOptionSelect(opt)}
                                            />
                                            <label
                                                className="form-check-label"
                                                dangerouslySetInnerHTML={{ __html: opt }}
                                            ></label>
                                        </div>
                                    ))}

                                    {/* Buttons */}
                                    <div className="mt-4">
                                        <div className="d-flex justify-content-between align-items-center">

                                            {/* LEFT SIDE */}
                                            <div className="d-flex gap-2">
                                                <button
                                                    className="btn btn-outline-secondary"
                                                    disabled={currentIndex === 0}
                                                    onClick={() => setCurrentIndex(currentIndex - 1)}
                                                >
                                                    ← Previous
                                                </button>

                                                <button
                                                    className="btn btn-primary"
                                                    onClick={() => {

                                                        if (currentIndex === questions.length - 1) {

                                                            Swal.fire({
                                                                title: "Submit Exam?",
                                                                text: "You have reached the last question. Do you want to submit the exam?",
                                                                icon: "warning",
                                                                showCancelButton: true,
                                                                confirmButtonColor: "#3085d6",
                                                                cancelButtonColor: "#d33",
                                                                confirmButtonText: "Yes, Submit Exam",
                                                                cancelButtonText: "Cancel"
                                                            }).then((result) => {
                                                                if (result.isConfirmed) {
                                                                    submitExam();
                                                                }
                                                            });

                                                        } else {
                                                            setCurrentIndex(currentIndex + 1);
                                                        }

                                                    }}
                                                >
                                                    Next →
                                                </button>
                                            </div>

                                            {/* RIGHT SIDE */}
                                            <div className="d-flex gap-2">
                                                <button className="btn btn-warning">
                                                    Mark for Review
                                                </button>

                                                <button
                                                    className="btn btn-danger"
                                                    onClick={() => {
                                                        const updated = { ...answers };
                                                        delete updated[currentIndex];
                                                        setAnswers(updated);
                                                    }}
                                                >
                                                    Clear Response
                                                </button>
                                            </div>

                                        </div>
                                    </div>
                                </>
                            )}

                        </div>
                    </div>
                </div>

                {/* RIGHT SIDE QUESTION NUMBERS */}
                <div className="col-md-3">
                    <div className="card shadow-sm">
                        <div className="card-body">

                            <div className="d-flex flex-wrap">
                                {questions.map((q, index) => (
                                    <button
                                        key={index}
                                        className={`btn btn-sm m-1 ${answers[index]
                                            ? "btn-success"
                                            : "btn-outline-secondary"
                                            }`}
                                        style={{ width: "45px" }}
                                        onClick={() => setCurrentIndex(index)}
                                    >
                                        {index + 1}
                                    </button>
                                ))}
                            </div>

                            <hr />

                            <div className="small">
                                <div>
                                    <span className="badge bg-success">
                                        Answered: {Object.keys(answers).length}
                                    </span>
                                </div>

                                <div className="mt-2">
                                    <span className="badge bg-secondary">
                                        Not Attempted: {questions.length - Object.keys(answers).length}
                                    </span>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default Exam;