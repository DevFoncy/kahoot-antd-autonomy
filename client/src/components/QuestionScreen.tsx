import { useState, useCallback, useEffect } from "react";
import { Card, Typography, Progress, Tag, Space } from "antd";
import { TrophyOutlined, ThunderboltOutlined } from "@ant-design/icons";
import { motion, AnimatePresence } from "framer-motion";
import Timer from "./Timer";
import ComponentDemo from "./ComponentDemo";
import AnswerOption from "./AnswerOption";
import { Question } from "@/data/questions";

const { Title, Text } = Typography;

interface QuestionScreenProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  score: number;
  onAnswer: (isCorrect: boolean, timeLeft: number) => void;
  onNext: () => void;
}

export default function QuestionScreen({
  question,
  questionNumber,
  totalQuestions,
  score,
  onAnswer,
  onNext,
}: QuestionScreenProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isTimerActive, setIsTimerActive] = useState(true);
  const [timeWhenAnswered, setTimeWhenAnswered] = useState<number>(0);

  useEffect(() => {
    setSelectedAnswer(null);
    setShowResult(false);
    setIsTimerActive(true);
    setTimeWhenAnswered(0);
  }, [question.id]);

  const handleTimeUp = useCallback(() => {
    if (!showResult) {
      setShowResult(true);
      setIsTimerActive(false);
      onAnswer(false, 0);
      setTimeout(onNext, 2500);
    }
  }, [showResult, onAnswer, onNext]);

  const handleAnswerClick = (index: number) => {
    if (selectedAnswer !== null || showResult) return;

    setSelectedAnswer(index);
    setShowResult(true);
    setIsTimerActive(false);

    const isCorrect = index === question.correctAnswer;
    const estimatedTimeLeft = 15;
    setTimeWhenAnswered(estimatedTimeLeft);
    onAnswer(isCorrect, estimatedTimeLeft);

    setTimeout(onNext, 2500);
  };

  const progressPercent = (questionNumber / totalQuestions) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-indigo-800 flex flex-col">
      <header className="bg-white/10 backdrop-blur-sm border-b border-white/20 px-6 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Tag color="blue" className="text-base px-3 py-1">
              {questionNumber}/{totalQuestions}
            </Tag>
            <Text className="text-white/80 hidden sm:inline">
              {question.componentType}
            </Text>
          </div>

          <Timer
            seconds={100}
            onTimeUp={handleTimeUp}
            isActive={isTimerActive}
          />

          <div className="flex items-center gap-2 bg-yellow-500/20 px-4 py-2 rounded-full">
            <TrophyOutlined className="text-yellow-400 text-xl" />
            <Text className="text-white font-bold text-xl">{score}</Text>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-auto px-4 py-6">
        <div className="max-w-4xl mx-auto space-y-6">
          <motion.div
            key={question.id}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="shadow-xl">
              <div className="text-center mb-4">
                <Tag color="purple" className="mb-3">
                  {question.componentType}
                </Tag>
                <Title level={3} className="!mb-0">
                  {question.question}
                </Title>
              </div>
            </Card>
          </motion.div>

          <motion.div
            key={`demo-${question.id}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <Card
              title={
                <Space>
                  <ThunderboltOutlined className="text-yellow-500" />
                  <span>Componente en Vivo</span>
                </Space>
              }
              className="shadow-lg"
            >
              <ComponentDemo componentType={question.componentType} />
            </Card>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <AnimatePresence>
              {question.options.map((option, index) => (
                <motion.div
                  key={`${question.id}-${index}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, delay: 0.2 + index * 0.05 }}
                >
                  <AnswerOption
                    text={option}
                    index={index}
                    isSelected={selectedAnswer === index}
                    isCorrect={index === question.correctAnswer}
                    showResult={showResult}
                    disabled={selectedAnswer !== null}
                    onClick={() => handleAnswerClick(index)}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {showResult && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Card
                className={`text-center ${
                  selectedAnswer === question.correctAnswer
                    ? "bg-green-50 border-green-300"
                    : "bg-red-50 border-red-300"
                }`}
              >
                <Text strong className="text-lg block mb-2">
                  {selectedAnswer === question.correctAnswer
                    ? "Correcto!"
                    : selectedAnswer === null
                    ? "Tiempo agotado!"
                    : "Incorrecto"}
                </Text>
                <Text className="text-gray-600">{question.explanation}</Text>
              </Card>
            </motion.div>
          )}
        </div>
      </div>

      <footer className="bg-white/10 px-4 py-2">
        <Progress
          percent={progressPercent}
          showInfo={false}
          strokeColor="#1890ff"
          size="small"
        />
      </footer>
    </div>
  );
}
