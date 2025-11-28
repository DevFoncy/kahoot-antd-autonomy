import { Card } from "antd";
import { CheckCircleFilled, CloseCircleFilled } from "@ant-design/icons";
import { motion } from "framer-motion";

interface AnswerOptionProps {
  text: string;
  index: number;
  isSelected: boolean;
  isCorrect: boolean | null;
  showResult: boolean;
  disabled: boolean;
  onClick: () => void;
}

const optionColors = [
  { bg: "bg-red-500", hover: "hover:bg-red-600", border: "border-red-600" },
  { bg: "bg-blue-500", hover: "hover:bg-blue-600", border: "border-blue-600" },
  { bg: "bg-yellow-500", hover: "hover:bg-yellow-600", border: "border-yellow-600" },
  { bg: "bg-green-500", hover: "hover:bg-green-600", border: "border-green-600" },
];

const optionLabels = ["A", "B", "C", "D"];

export default function AnswerOption({
  text,
  index,
  isSelected,
  isCorrect,
  showResult,
  disabled,
  onClick,
}: AnswerOptionProps) {
  const color = optionColors[index];

  const getBackgroundClass = () => {
    if (showResult) {
      if (isCorrect) return "bg-green-500 border-green-600";
      if (isSelected && !isCorrect) return "bg-red-500 border-red-600";
      return "bg-gray-300 dark:bg-gray-600 opacity-50";
    }
    if (isSelected) return `${color.bg} ${color.border} ring-4 ring-white`;
    return `${color.bg} ${color.hover}`;
  };

  return (
    <motion.div
      whileHover={disabled ? {} : { scale: 1.02 }}
      whileTap={disabled ? {} : { scale: 0.98 }}
      transition={{ duration: 0.15 }}
    >
      <Card
        data-testid={`answer-option-${index}`}
        className={`cursor-pointer transition-all duration-200 border-2 ${getBackgroundClass()} ${
          disabled ? "cursor-not-allowed" : ""
        }`}
        styles={{ body: { padding: "16px 20px" } }}
        onClick={disabled ? undefined : onClick}
      >
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-bold text-white text-lg">
            {optionLabels[index]}
          </div>
          <span className="text-white font-medium text-lg flex-1">{text}</span>
          {showResult && isCorrect && (
            <CheckCircleFilled className="text-white text-2xl" />
          )}
          {showResult && isSelected && !isCorrect && (
            <CloseCircleFilled className="text-white text-2xl" />
          )}
        </div>
      </Card>
    </motion.div>
  );
}
