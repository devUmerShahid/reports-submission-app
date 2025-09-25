import React from "react";

function Start({ onNext }) {
  return (
    <div className="border-1 p-10 shadow-xl rounded-md flex flex-col items-center space-y-8 bg-sky-50 ">
      <h2 className="font-mono text-2xl font-bold">
        Welcome to the Report Submission Tool
      </h2>

      <button
        onClick={onNext}
        className="p-4 w-44 bg-sky-500 rounded-md text-white text-base font-medium"
      >
        Get Started
      </button>
    </div>
  );
}

export default Start;
