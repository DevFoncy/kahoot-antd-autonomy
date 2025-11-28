import { Button, Card, Typography, Table, Tag, Progress, Space } from "antd";
import {
  TrophyOutlined,
  ReloadOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  ClockCircleOutlined,
} from "@ant-design/icons";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { useEffect } from "react";

const { Title, Text } = Typography;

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

interface ResultsScreenProps {
  score: number;
  totalQuestions: number;
  maxScore: number;
  results: AnswerResult[];
  onPlayAgain: () => void;
}

export default function ResultsScreen({
  score,
  totalQuestions,
  maxScore,
  results,
  onPlayAgain,
}: ResultsScreenProps) {
  const correctAnswers = results.filter((r) => r.isCorrect).length;
  const percentage = Math.round((score / maxScore) * 100);

  useEffect(() => {
    if (percentage >= 70) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
    }
  }, [percentage]);

  const getGrade = () => {
    if (percentage >= 90) return { text: "Experto en Ant Design!", color: "gold" };
    if (percentage >= 70) return { text: "Muy Bien!", color: "green" };
    if (percentage >= 50) return { text: "Buen Intento", color: "blue" };
    return { text: "Sigue Practicando", color: "orange" };
  };

  const grade = getGrade();

  const columns = [
    {
      title: "#",
      dataIndex: "questionId",
      key: "questionId",
      width: 50,
    },
    {
      title: "Componente",
      dataIndex: "componentType",
      key: "componentType",
      width: 120,
      render: (type: string) => <Tag color="purple">{type}</Tag>,
    },
    {
      title: "Pregunta",
      dataIndex: "question",
      key: "question",
      ellipsis: true,
    },
    {
      title: "Tu Respuesta",
      dataIndex: "userAnswer",
      key: "userAnswer",
      width: 150,
      render: (answer: string | null, record: AnswerResult) => (
        <span className={record.isCorrect ? "text-green-600" : "text-red-600"}>
          {answer || "Sin respuesta"}
        </span>
      ),
    },
    {
      title: "Correcta",
      dataIndex: "correctAnswer",
      key: "correctAnswer",
      width: 150,
      render: (answer: string) => (
        <span className="text-green-600 font-medium">{answer}</span>
      ),
    },
    {
      title: "Resultado",
      key: "result",
      width: 100,
      render: (_: unknown, record: AnswerResult) =>
        record.isCorrect ? (
          <Tag color="success" icon={<CheckCircleOutlined />}>
            +{record.pointsEarned}
          </Tag>
        ) : (
          <Tag color="error" icon={<CloseCircleOutlined />}>
            0
          </Tag>
        ),
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-indigo-800 p-4 md:p-8">
      <div className="max-w-5xl mx-auto space-y-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="shadow-2xl">
            <div className="text-center py-6">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              >
                <div className="w-28 h-28 mx-auto mb-4 bg-yellow-100 rounded-full flex items-center justify-center">
                  <TrophyOutlined className="text-6xl text-yellow-500" />
                </div>
              </motion.div>

              <Tag color={grade.color} className="text-lg px-4 py-1 mb-4">
                {grade.text}
              </Tag>

              <Title level={1} className="!mb-2">
                {score} puntos
              </Title>
              <Text className="text-lg text-gray-500 block mb-6">
                de {maxScore} posibles
              </Text>

              <div className="max-w-md mx-auto mb-8">
                <Progress
                  percent={percentage}
                  strokeColor={{
                    "0%": "#108ee9",
                    "100%": "#87d068",
                  }}
                  strokeWidth={12}
                  format={(percent) => `${percent}%`}
                />
              </div>

              <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto mb-8">
                <Card size="small" className="bg-green-50 border-green-200">
                  <CheckCircleOutlined className="text-2xl text-green-600 mb-1" />
                  <Text strong className="block text-2xl text-green-600">
                    {correctAnswers}
                  </Text>
                  <Text className="text-sm text-gray-500">Correctas</Text>
                </Card>
                <Card size="small" className="bg-red-50 border-red-200">
                  <CloseCircleOutlined className="text-2xl text-red-600 mb-1" />
                  <Text strong className="block text-2xl text-red-600">
                    {totalQuestions - correctAnswers}
                  </Text>
                  <Text className="text-sm text-gray-500">Incorrectas</Text>
                </Card>
                <Card size="small" className="bg-blue-50 border-blue-200">
                  <ClockCircleOutlined className="text-2xl text-blue-600 mb-1" />
                  <Text strong className="block text-2xl text-blue-600">
                    {totalQuestions}
                  </Text>
                  <Text className="text-sm text-gray-500">Total</Text>
                </Card>
              </div>

              <Space>
                <Button
                  type="primary"
                  size="large"
                  icon={<ReloadOutlined />}
                  onClick={onPlayAgain}
                  data-testid="button-play-again"
                  className="h-12 px-8 text-lg"
                >
                  Jugar de Nuevo
                </Button>
              </Space>
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <Card title="Detalle de Respuestas" className="shadow-xl">
            <Table
              columns={columns}
              dataSource={results.map((r) => ({ ...r, key: r.questionId }))}
              pagination={false}
              scroll={{ x: 800 }}
              size="middle"
            />
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
