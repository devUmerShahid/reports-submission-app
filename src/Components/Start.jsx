import React from "react";
import { useNavigate } from "react-router-dom";

function Start() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center space-y-4 h-dvh justify-center ">
    <div className="flex flex-col items-center justify-items-center space-y-4 bg-sky-50 p-20 w-120  rounded-md shadow-xl">
      
      <h1 className="font-serif text-sky-500 text-3xl">uExel</h1>
      <h2 className="font-mono text-2xl font-bold">
        Report Submission Tool
      </h2>

      <button onClick={()=>navigate("/upload")} className="p-4 w-44 bg-sky-500 rounded-md text-white text-base font-medium">
        Get Started
      </button>
    </div>
    </div>
  );
}

export default Start;
