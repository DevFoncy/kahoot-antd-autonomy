import AnswerOption from "../AnswerOption";
import { ConfigProvider } from "antd";

export default function AnswerOptionExample() {
  return (
    <ConfigProvider>
      <div className="p-6 bg-indigo-900 space-y-4">
        <AnswerOption
          text="onClick"
          index={0}
          isSelected={false}
          isCorrect={null}
          showResult={false}
          disabled={false}
          onClick={() => console.log("Option 0 clicked")}
        />
        <AnswerOption
          text="onPress"
          index={1}
          isSelected={true}
          isCorrect={null}
          showResult={false}
          disabled={false}
          onClick={() => console.log("Option 1 clicked")}
        />
        <AnswerOption
          text="handleClick"
          index={2}
          isSelected={false}
          isCorrect={true}
          showResult={true}
          disabled={true}
          onClick={() => console.log("Option 2 clicked")}
        />
        <AnswerOption
          text="onTap"
          index={3}
          isSelected={true}
          isCorrect={false}
          showResult={true}
          disabled={true}
          onClick={() => console.log("Option 3 clicked")}
        />
      </div>
    </ConfigProvider>
  );
}
