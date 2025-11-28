import { Progress } from "antd";
import { useEffect, useState } from "react";

interface TimerProps {
  seconds: number;
  onTimeUp: () => void;
  isActive: boolean;
}

export default function Timer({ seconds, onTimeUp, isActive }: TimerProps) {
  const [timeLeft, setTimeLeft] = useState(seconds);

  useEffect(() => {
    setTimeLeft(seconds);
  }, [seconds]);

  useEffect(() => {
    if (!isActive) return;

    if (timeLeft <= 0) {
      onTimeUp();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, isActive, onTimeUp]);

  const percent = (timeLeft / seconds) * 100;
  
  const getStrokeColor = () => {
    if (timeLeft > 15) return "#1890ff";
    if (timeLeft > 5) return "#faad14";
    return "#ff4d4f";
  };

  return (
    <div className={`transition-all duration-300 ${timeLeft <= 10 ? "animate-pulse" : ""}`}>
      <Progress
        type="circle"
        percent={percent}
        format={() => (
          <span className="text-2xl font-bold" style={{ color: getStrokeColor() }}>
            {timeLeft}s
          </span>
        )}
        size={80}
        strokeColor={getStrokeColor()}
        strokeWidth={8}
      />
    </div>
  );
}
