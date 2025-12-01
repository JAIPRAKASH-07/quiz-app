import React, { useState } from "react";
import { Button, Container, Row, Col, Card, Form } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

const quizData = [
  {
    question: "What is the capital of France?",
    options: ["Paris", "Berlin", "Madrid", "Lisbon"],
    answer: "Paris",
  },
  {
    question: "Which language is used for web development?",
    options: ["Python", "JavaScript", "C++", "Java"],
    answer: "JavaScript",
  },
 
];

const QuizApp = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [selectedOption, setSelectedOption] = useState("");

  const handleAnswerSubmit = () => {
    if (selectedOption === quizData[currentQuestion].answer) {
      setScore(score + 1);
    }
    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < quizData.length) {
      setCurrentQuestion(nextQuestion);
      setSelectedOption("");
    } else {
      setShowScore(true);
    }
  };

  return (
    <Container className="mt-5">
      <Row className="justify-content-center">
        <Col md={8}>
          <Card>
            <Card.Body>
              <Card.Title className="text-center">Quiz Application</Card.Title>
              {showScore ? (
                <div className="text-center">
                  <h2>
                    Your score: {score}/{quizData.length}
                  </h2>
                  <Button
                    variant="primary"
                    onClick={() => window.location.reload()}
                  >
                    Restart Quiz
                  </Button>
                </div>
              ) : (
                <div>
                  <h4>
                    Question {currentQuestion + 1}/{quizData.length}
                  </h4>
                  <p>{quizData[currentQuestion].question}</p>
                  <Form>
                    {quizData[currentQuestion].options.map((option, index) => (
                      <Form.Check
                        key={index}
                        id={`option-${index}`}
                        name="quiz-option"
                        label={option}
                        value={option}
                        checked={selectedOption === option}
                        onChange={(e) => setSelectedOption(e.target.value)}
                      />
                    ))}
                  </Form>
                  <div className="d-flex justify-content-between mt-4">
                    <Button
                      variant="secondary"
                      onClick={() => {
                        if (currentQuestion > 0) {
                          setCurrentQuestion(currentQuestion - 1);
                          setSelectedOption("");
                        }
                      }}
                      disabled={currentQuestion === 0}
                    >
                      Back
                    </Button>
                    <Button
                      variant="success"
                      onClick={() => {
                        const nextQuestion = currentQuestion + 1;
                        if (nextQuestion < quizData.length) {
                          setCurrentQuestion(nextQuestion);
                          setSelectedOption("");
                        }
                      }}
                      disabled={currentQuestion === quizData.length - 1}
                    >
                      Next
                    </Button>
                    <Button
                      variant="primary"
                      onClick={handleAnswerSubmit}
                      disabled={!selectedOption}
                    >
                      Submit
                    </Button>
                  </div>
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default QuizApp;
