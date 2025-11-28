import Timer from "../Timer";

export default function TimerExample() {
  return (
    <div className="p-8 bg-indigo-900 flex items-center justify-center">
      <Timer
        seconds={30}
        onTimeUp={() => console.log("Time is up!")}
        isActive={true}
      />
    </div>
  );
}
