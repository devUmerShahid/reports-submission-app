import React from "react";
import { BrowserRouter as Router , Routes, Route } from "react-router-dom";
//import Start from "./Components/Start";
import Upload from "./Components/Upload";
import ReportDisplay from "./Components/ReportDisplay";

function App() {
  //const [step, setStep] = useState(1); // 1 = Start, 2 = Upload, 3 = Display

  return (
    <Router>
    <div className="flex flex-col justify-start  items-stretch h-screen bg-white">
      <Routes>
        <Route path="/" element={<Upload/>}/>
        {/* <Route path="/upload" element={<Upload/>}/> */}
        <Route path="/report/:id" element={<ReportDisplay/>}/>
      {/* {step === 1 && <Start onNext={() => setStep(2)} />}
      {step === 2 && <Upload onSubmit={() => setStep(3)} />}
      {step === 3 && <ReportDisplay />} */}
      </Routes>
    </div>
    </Router>
  );
}

export default App;
