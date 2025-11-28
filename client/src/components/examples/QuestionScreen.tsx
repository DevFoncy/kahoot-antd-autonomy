import QuestionScreen from "../QuestionScreen";
import { ConfigProvider } from "antd";
import { questions } from "@/data/questions";

export default function QuestionScreenExample() {
  return (
    <ConfigProvider>
      <QuestionScreen
        question={questions[0]}
        questionNumber={1}
        totalQuestions={10}
        score={250}
        onAnswer={(isCorrect, timeLeft) => 
          console.log(`Answered: ${isCorrect}, Time left: ${timeLeft}`)
        }
        onNext={() => console.log("Next question")}
      />
    </ConfigProvider>
  );
}
