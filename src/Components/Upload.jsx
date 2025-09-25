import React, { useState } from "react";
import Papa from "papaparse";
//import * as XLSX from "xlsx";
import * as pdfjsLib from "pdfjs-dist";
import pdfjsWorker from "pdfjs-dist/build/pdf.worker?url";

//  Configure PDF worker
pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker;


function Upload({ onSubmit }) {
  const [file, setFile] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!file) {
      alert("Please upload a file first.");
      return;
    }

    const fileType = file.name.split(".").pop().toLowerCase();

    // if (fileType === "csv") {
    //   parseCSV(file);
    // } else if (fileType === "xlsx" || fileType === "xls") {
    //   parseExcel(file);
    // } else 
      if (fileType === "pdf") {
      parsePDF(file);
    } else {
      alert("Unsupported file type. Please upload PDF.");
    }
  };

  // Parse CSV
  // const parseCSV = (file) => {
  //   Papa.parse(file, {
  //     header: true,
  //     complete: (result) => {
  //       console.log("CSV Data:", result.data);
  //       localStorage.setItem("reportData", JSON.stringify(result.data));
  //       localStorage.setItem("uploadedFileName", file.name);
  //       onSubmit();
  //     },
  //   });
  // };

  // Parse Excel
  // const parseExcel = (file) => {
  //   const reader = new FileReader();
  //   reader.onload = (e) => {
  //     const data = new Uint8Array(e.target.result);
  //     const workbook = XLSX.read(data, { type: "array" });
  //     const sheetName = workbook.SheetNames[0];
  //     const worksheet = workbook.Sheets[sheetName];
  //     const jsonData = XLSX.utils.sheet_to_json(worksheet);

  //     console.log("Excel Data:", jsonData);
  //     localStorage.setItem("reportData", JSON.stringify(jsonData));
  //     localStorage.setItem("uploadedFileName", file.name);
  //     onSubmit();
  //   };
  //   reader.readAsArrayBuffer(file);
  // };

  // Parse PDF
  // inside Upload.jsx
// Parse PDF
const parsePDF = async (file) => {
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

  let extractedText = "";
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const textContent = await page.getTextContent();
    const pageText = textContent.items.map((it) => it.str).join(" ");
    extractedText += pageText + "\n";
  }

  console.log("Raw PDF text:", extractedText);

  //  Regex: (index) (description) (elapsed time) (status)
  // Example: 1   navigateToUrl(...) ... 0.125s PASSED
  const stepRegex = /(\d+)\s+(.+?)\s+([\d.]+s)\s+(PASSED|FAILED)/g;
  const reportData = [];
  let match;
  let counter = 1;

  while ((match = stepRegex.exec(extractedText)) !== null) {
    reportData.push({
      "Test Case": `TC-${counter.toString().padStart(3, "0")}`,
      Description: match[2].trim(),
      Elapsed: match[3],
      Status: match[4],
      Reason: match[4] === "FAILED" ? "Check details in PDF" : "",
    });
    counter++;
  }

  console.log("Parsed PDF data:", reportData);

  localStorage.setItem("reportData", JSON.stringify(reportData));
  localStorage.setItem("uploadedFileName", file.name);
  onSubmit();
};


  // const parsePDF = async (file) => {
  //   const arrayBuffer = await file.arrayBuffer();
  //   const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

  //   let extractedText = "";
  //   for (let i = 1; i <= pdf.numPages; i++) {
  //     const page = await pdf.getPage(i);
  //     const textContent = await page.getTextContent();
  //     const pageText = textContent.items.map((it) => it.str).join(" ");
  //     extractedText += pageText + "\n";
  //   }

  //   console.log("Raw PDF text:", extractedText);

  //   // Regex to find test steps like:
  //   // 1   openBrowser("") .... PASSED
  //   const stepRegex = /(\d+)\s+(.+?)\s+(PASSED|FAILED)/g;
  //   const reportData = [];
  //   let match;
  //   let counter = 1;

  //   while ((match = stepRegex.exec(extractedText)) !== null) {
  //     reportData.push({
  //       "Test Case": `TC-${counter.toString().padStart(3, "0")}`,
  //       Description: match[2].trim(),
  //       Status: match[3],
  //       Reason: match[3] === "FAILED" ? "Check details in PDF" : "",
  //     });
  //     counter++;
  //   }

  //   console.log("Parsed PDF data:", reportData);

  //   localStorage.setItem("reportData", JSON.stringify(reportData));
  //   onSubmit();
  // };

  return (
    <div className="border-1 p-10 shadow-xl rounded-md flex flex-col items-center space-y-4 bg-sky-50">
      <h2 className="font-mono text-2xl font-bold">Upload Test Report</h2>

      <form onSubmit={handleSubmit} className="flex flex-col space-y-4 items-center">
        <input
          type="file"
          accept=".pdf,.csv,.xlsx,.xls"
          onChange={(e) => setFile(e.target.files[0])}
          className="border rounded-md p-2 w-72"
        />

        <button
          type="submit"
          className="p-4 w-44 bg-green-600 rounded-md text-white text-base font-medium"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default Upload;
