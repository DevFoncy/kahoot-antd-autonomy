import { useState, useCallback } from "react";
import { ConfigProvider, App as AntApp } from "antd";
import esES from "antd/locale/es_ES";
import StartScreen from "./StartScreen";
import QuestionScreen from "./QuestionScreen";
import ResultsScreen from "./ResultsScreen";
import { questions, Question } from "@/data/questions";

type GameState = "start" | "playing" | "results";

interface AnswerResult {
  questionId: number;
  question: string;
  componentType: string;
  userAnswer: string | null;
  correctAnswer: string;
  isCorrect: boolean;
  timeUsed: number;
  pointsEarned: number;
}

const MAX_POINTS_PER_QUESTION = 100;
const TIME_PER_QUESTION = 300;

export default function AntDesignQuiz() {
  const [gameState, setGameState] = useState<GameState>("start");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [results, setResults] = useState<AnswerResult[]>([]);
  const [shuffledQuestions, setShuffledQuestions] = useState<Question[]>([]);

  const shuffleArray = <T,>(array: T[]): T[] => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  const handleStart = useCallback(() => {
    const shuffled = shuffleArray(questions);
    setShuffledQuestions(shuffled);
    setGameState("playing");
    setCurrentQuestionIndex(0);
    setScore(0);
    setResults([]);
  }, []);

  const calculatePoints = (timeLeft: number): number => {
    const timeBonus = Math.floor((timeLeft / TIME_PER_QUESTION) * 50);
    return MAX_POINTS_PER_QUESTION + timeBonus;
  };

  const handleAnswer = useCallback(
    (isCorrect: boolean, timeLeft: number) => {
      const currentQuestion = shuffledQuestions[currentQuestionIndex];
      const pointsEarned = isCorrect ? calculatePoints(timeLeft) : 0;

      if (isCorrect) {
        setScore((prev) => prev + pointsEarned);
      }

      const result: AnswerResult = {
        questionId: currentQuestionIndex + 1,
        question: currentQuestion.question,
        componentType: currentQuestion.componentType,
        userAnswer: isCorrect
          ? currentQuestion.options[currentQuestion.correctAnswer]
          : timeLeft === 0
          ? null
          : "Respuesta incorrecta",
        correctAnswer: currentQuestion.options[currentQuestion.correctAnswer],
        isCorrect,
        timeUsed: TIME_PER_QUESTION - timeLeft,
        pointsEarned,
      };

      setResults((prev) => [...prev, result]);
    },
    [currentQuestionIndex, shuffledQuestions]
  );

  const handleNext = useCallback(() => {
    if (currentQuestionIndex < shuffledQuestions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      setGameState("results");
    }
  }, [currentQuestionIndex, shuffledQuestions.length]);

  const handlePlayAgain = useCallback(() => {
    setGameState("start");
    setCurrentQuestionIndex(0);
    setScore(0);
    setResults([]);
  }, []);

  const maxPossibleScore = questions.length * (MAX_POINTS_PER_QUESTION + 50);

  return (
    <ConfigProvider
      locale={esES}
      theme={{
        token: {
          colorPrimary: "#1890ff",
          borderRadius: 8,
        },
      }}
    >
      <AntApp>
        {gameState === "start" && <StartScreen onStart={handleStart} />}

        {gameState === "playing" && shuffledQuestions.length > 0 && (
          <QuestionScreen
            question={shuffledQuestions[currentQuestionIndex]}
            questionNumber={currentQuestionIndex + 1}
            totalQuestions={shuffledQuestions.length}
            score={score}
            onAnswer={handleAnswer}
            onNext={handleNext}
          />
        )}

        {gameState === "results" && (
          <ResultsScreen
            score={score}
            totalQuestions={questions.length}
            maxScore={maxPossibleScore}
            results={results}
            onPlayAgain={handlePlayAgain}
          />
        )}
      </AntApp>
    </ConfigProvider>
  );
}
