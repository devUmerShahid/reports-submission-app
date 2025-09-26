import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Papa from "papaparse";
//import * as XLSX from "xlsx";
import * as pdfjsLib from "pdfjs-dist";
import pdfjsWorker from "pdfjs-dist/build/pdf.worker?url";

import {collection, addDoc, getDocs} from 'firebase/firestore';
import { db } from "../firebase";
//  Configure PDF worker
pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker;


function Upload({ onSubmit }) {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);

  const [existingReports, setExistingReports] = useState([]);

  useEffect(() => {
    const fetchTeports= async() =>{
      const colRef= collection(db, 'reports');
      const snapshot= await getDocs(colRef);
      const reports= snapshot.docs.map(doc=>({
        id: doc.id,
        ...doc.data(),
      }));
      setExistingReports(reports);
    };
    fetchTeports();
  },[]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!file) {
      alert("Please upload a file first.");
      return;
    }

    const fileType = file.name.split(".").pop().toLowerCase();
      if (fileType === "pdf") {
      parsePDF(file);
    } else {
      alert("Unsupported file type. Please upload PDF.");
    }
  };

//Parse PDF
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

  // Keep only the steps section after "Details"
  const startIndex = extractedText.indexOf("Details");
  const relevantText =
    startIndex !== -1 ? extractedText.slice(startIndex) : extractedText;
  // Match entire blocks: index ... elapsed ... PASSED|FAILED
  const stepRegex =
    /(\d+)\s+([\s\S]*?)([\d.]+s)\s+(PASSED|FAILED)/g;

  const reportData = [];
  let match;

  while ((match = stepRegex.exec(relevantText)) !== null) {
    const index = match[1];
    const block = match[2].trim(); // contains Case + Details
    const elapsed = match[3];
    const status = match[4];
    // Extract Case = first function-like or command-like thing
    const caseMatch = block.match(/[a-zA-Z]+\([^)]*\)/);
    const caseText = caseMatch ? caseMatch[0] : block.split(" ")[0];
    // Everything else = Details (don’t split further!)
    const details = caseMatch
      ? block.substring(block.indexOf(caseMatch[0]) + caseMatch[0].length).trim()
      : block;

    reportData.push({
      "#": index,
      Case: caseText,
      Details: details,
      Elapsed: elapsed,
      Status: status,
    });
  }

  console.log("Parsed PDF data:", reportData);

  try {
  const colRef = collection(db, "reports");
  const docRef = await addDoc(colRef, {
    fileName: file.name,
    createdAt: new Date(),
    data: reportData,
  });
  console.log("Report Saved with ID:", docRef.id);
  // Redirect to report page with ID
  navigate('/report/${docRef.id}');
  //window.location.href = `/report/${docRef.id}`;
} catch (err) {
  console.error("Error saving report", err);
}
  // try{
  //   const colRef= collection(db, 'reports');
  //   await addDoc(colRef, {fileName:file.name, createdAt: new Date(), data:reportData});
  //   console.log("Report Saved");
  // }catch(err){
  //   console.error("Error to Saving", err);
  // }

  onSubmit();
};

  return (
    <div className="flex flex-col items-center space-y-4 h-dvh justify-top margin-top-10">
    <div className="flex flex-col items-center space-y-4  p-15 w-120 h-80 rounded-md ">
      <h1 className="font-serif text-sky-500 text-3xl">uExel</h1>
      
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
          className="p-4 w-44 bg-sky-500 rounded-md text-white text-base font-medium"
        >
          Submit
        </button>
      </form>

      <div className="flex flex-col items-center space-y-4  p-15 w-120 h-80 rounded-md ">
  <h3 className="font-mono text-2xl font-bold ">View All Reports</h3>
  {existingReports.length === 0 ? (
    <p className="text-gray-500">No reports found.</p>
  ) : (
    <ul className="space-y-2">
      {existingReports.map((report) => (
        <li
          key={report.id}
          className="flex justify-between items-center border rounded-md p-2 bg-white shadow"
        >
          <span>{report.fileName || "Unnamed Report"}</span>
          <button
            onClick={() => navigate(`/report/${report.id}`)}
            className="px-3 py-1 bg-sky-500 text-white rounded hover:bg-sky-600"
          >
            View
          </button>
        </li>
      ))}
    </ul>
  )}
</div>
    </div>
    </div>
  );
}
export default Upload;