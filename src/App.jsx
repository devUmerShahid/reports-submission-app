import React, { useState } from "react";
import Start from "./Components/Start";
import Upload from "./Components/Upload";
import ReportDisplay from "./Components/ReportDisplay";

function App() {
  const [step, setStep] = useState(1); // 1 = Start, 2 = Upload, 3 = Display

  return (
    <div className="flex flex-col justify-start  items-center h-screen bg-white">
      {step === 1 && <Start onNext={() => setStep(2)} />}
      {step === 2 && <Upload onSubmit={() => setStep(3)} />}
      {step === 3 && <ReportDisplay />}
    </div>
  );
}

export default App;
