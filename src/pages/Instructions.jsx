import { React, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Instructions() {

    const navigate = useNavigate();
    const student = JSON.parse(localStorage.getItem("student"));


    useEffect(() => {

        const elem = document.documentElement;

        if (elem.requestFullscreen) {
            elem.requestFullscreen();
        }

    }, []);

    const startExam = () => {
        const elem = document.documentElement;

        if (elem.requestFullscreen) {
            elem.requestFullscreen();
        }

        navigate("/exam");
    };

    return (
        <div className="container-fluid mt-5">
            <div className="card shadow">
                <div className="card-body">

                    <h4 className="text-center mb-4 text-danger">
                        Instructions Details
                    </h4>

                    <div className="mb-3">
                        <strong>Candidate Name :</strong>{" "}
                        {student?.first_name} {student?.last_name}
                    </div>

                    <ol className="small">
                        <li>
                            The test screen contains questions with four options for each answer.
                            Candidates need to select the correct option.
                        </li>

                        <li>
                            Previous and Next buttons help to navigate through the questions.
                            Candidate can also select question by clicking on question number.
                        </li>

                        <li>
                            On the top of the main screen candidate can view the exam details,
                            time remaining, Roll Number, Name and Photo.
                        </li>

                        <li>
                            Answered and Not Attempted questions are displayed in different colors.
                        </li>

                        <li>
                            Click on Attempt Later to mark question for review.
                        </li>

                        <li>
                            If candidate wants to erase answer then click on Erase button.
                        </li>

                        <li>
                            Total Questions: 100 | Time: 90 Minutes
                            Negative Marking: 1 mark deducted for every 3 wrong answers.
                        </li>

                        <li>
                            Test automatically closes when the time is over.
                        </li>
                    </ol>

                    <div className="text-center mt-4">
                        <button
                            className="btn btn-primary px-4"
                            onClick={startExam}
                        >
                            Click here to Start Practice Test
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default Instructions;