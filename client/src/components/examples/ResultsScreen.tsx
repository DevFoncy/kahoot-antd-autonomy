import ResultsScreen from "../ResultsScreen";
import { ConfigProvider } from "antd";

const mockResults = [
  {
    questionId: 1,
    question: "¿Cuál es el prop para ejecutar una función cuando se hace click?",
    componentType: "Button",
    userAnswer: "onClick",
    correctAnswer: "onClick",
    isCorrect: true,
    timeUsed: 12,
    pointsEarned: 100,
  },
  {
    questionId: 2,
    question: "¿Qué prop se usa para mostrar texto dentro de un Input cuando está vacío?",
    componentType: "Input",
    userAnswer: "hint",
    correctAnswer: "placeholder",
    isCorrect: false,
    timeUsed: 25,
    pointsEarned: 0,
  },
  {
    questionId: 3,
    question: "¿Qué prop del Select permite selección múltiple?",
    componentType: "Select",
    userAnswer: "mode='multiple'",
    correctAnswer: "mode='multiple'",
    isCorrect: true,
    timeUsed: 8,
    pointsEarned: 100,
  },
];

export default function ResultsScreenExample() {
  return (
    <ConfigProvider>
      <ResultsScreen
        score={650}
        totalQuestions={10}
        maxScore={1000}
        results={mockResults}
        onPlayAgain={() => console.log("Play again clicked")}
      />
    </ConfigProvider>
  );
}
