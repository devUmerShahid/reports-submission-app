import React, { useEffect, useState } from "react";
import { collection, getDocs, query, orderBy, limit } from "firebase/firestore";
import { db } from "../firebase";

function ReportDisplay() {
  const [reportData, setReportData] = useState([]);
  const [fileName, setFileName] = useState("Test Report");

  useEffect(() => {
    const fetchLatestReport = async () => {
      try {
        const q = query(
          collection(db, "reports"),
          orderBy("createdAt", "desc"),
          limit(1)
        );

        const snapshot = await getDocs(q);
        if (!snapshot.empty) {
          const latestDoc = snapshot.docs[0].data();
          setReportData(latestDoc.data || []);
          setFileName(latestDoc.fileName || "Test Report");
        }
      } catch (error) {
        console.error("Error fetching report:", error);
      }
    };

    fetchLatestReport();
  }, []);


  const handleshare=async()=>{
    const url = window.location.href;
    try{
      await navigator.clipboard.writeText(url);
      alert("Link Copied to Clipboard");
      //setTimeout(() => alert(false), 2000);
    }catch(err){
      console.error("Failed to copy: ", err);
    }
  };

  return (
    <div className="p-10  rounded-md  ">
      <div className="flex flex-row justify-around items-center mb-6">
      <h2 className="text-2xl font-bold mb-6 text-center">
        {fileName} Results
      </h2>

      <button onClick={handleshare} className="mb-4 p-2 bg-sky-500 text-white rounded-md">
        Share Report
      </button>
      </div>

      <table className="min-w-full border border-gray-300">
        <thead>
          <tr className="bg-gray-200">
            <th className="border px-4 py-2">#</th>
            <th className="border px-4 py-2">Case</th>
            <th className="border px-4 py-2">Details</th>
            <th className="border px-4 py-2">Elapsed</th>
            <th className="border px-4 py-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {reportData.length === 0 ? (
            <tr>
              <td colSpan="5" className="text-center py-4">
                No report data found.
              </td>
            </tr>
          ) : (
            reportData.map((row, index) => (
              <tr key={index} className="text-center">
                <td className="border px-4 py-2">{index + 1}</td>
                <td className="border px-4 py-2">{row.Case || "-"}</td>
                <td className="border px-4 py-2 text-left">
                  {row.Details || "-"}
                </td>
                <td className="border px-4 py-2">{row.Elapsed || "-"}</td>
                <td
                  className={`border px-4 py-2 font-semibold ${
                    row.Status?.toUpperCase() === "PASSED"
                      ? "text-green-600"
                      : row.Status?.toUpperCase() === "FAILED"
                      ? "text-red-600"
                      : "text-gray-600"
                  }`}
                >
                  {row.Status || "-"}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ReportDisplay;











// import React, { useEffect, useState } from "react";

// function ReportDisplay() {
//   const [reportData, setReportData] = useState([]);
//   const [fileName, setFileName] = useState("Test Report");


//   useEffect(() => {
//     const data = localStorage.getItem("reportData");
//       const storedFileName = localStorage.getItem("uploadedFileName");

//     if (data) {
//       setReportData(JSON.parse(data));
//     }

//     if (storedFileName) {
//     setFileName(storedFileName);
//   }
//   }, []);

//   return (
//     <div className="p-10 bg-sky-50 rounded-md shadow-xl w-4/5">
//       <h2 className="text-2xl font-bold mb-6 text-center">
//   {fileName} Results
// </h2>


//       {
//       <table className="min-w-full border border-gray-300">
//   <thead>
//     <tr className="bg-gray-200">
//       <th className="border px-4 py-2">#</th>
//       <th className="border px-4 py-2">Test Case</th>
//       <th className="border px-4 py-2">Description</th>
//       <th className="border px-4 py-2">Elapsed</th> {/* NEW */}
//       <th className="border px-4 py-2">Status</th>
//       <th className="border px-4 py-2">Reason</th>
//     </tr>
//   </thead>
//   <tbody>
//     {reportData.length === 0 ? (
//       <tr>
//         <td colSpan="6" className="text-center py-4">
//           No report data found.
//         </td>
//       </tr>
//     ) : (
//       reportData.map((row, index) => (
//         <tr key={index} className="text-center">
//           <td className="border px-4 py-2">{index + 1}</td>
//           <td className="border px-4 py-2">{row["Test Case"] || "-"}</td>
//           <td className="border px-4 py-2">{row["Description"] || "-"}</td>
//           <td className="border px-4 py-2">{row["Elapsed"] || "-"}</td> {/* NEW */}
//           <td
//             className={`border px-4 py-2 font-semibold ${
//               row.Status?.toUpperCase() === "PASSED"
//                 ? "text-green-600"
//                 : row.Status?.toUpperCase() === "FAILED"
//                 ? "text-red-600"
//                 : "text-gray-600"
//             }`}
//           >
//             {row.Status || "-"}
//           </td>
//           <td className="border px-4 py-2">{row.Reason || "-"}</td>
//         </tr>
//       ))
//     )}
//   </tbody>
// </table>

      
//       /* <table className="min-w-full border border-gray-300">
//         <thead>
//           <tr className="bg-gray-200">
//             <th className="border px-4 py-2">#</th>
//             <th className="border px-4 py-2">Test Case</th>
//             <th className="border px-4 py-2">Description</th>
//             <th className="border px-4 py-2">Status</th>
//             <th className="border px-4 py-2">Reason</th>
//           </tr>
//         </thead>
//         <tbody>
//           {reportData.length === 0 ? (
//             <tr>
//               <td colSpan="5" className="text-center py-4">
//                 No report data found.
//               </td>
//             </tr>
//           ) : (
//             reportData.map((row, index) => (
//               <tr key={index} className="text-center">
//                 <td className="border px-4 py-2">{index + 1}</td>
//                 <td className="border px-4 py-2">{row["Test Case"] || "-"}</td>
//                 <td className="border px-4 py-2">{row["Description"] || "-"}</td>
//                 <td
//                   className={`border px-4 py-2 font-semibold ${
//                     row.Status?.toUpperCase() === "PASSED"
//                       ? "text-green-600"
//                       : row.Status?.toUpperCase() === "FAILED"
//                       ? "text-red-600"
//                       : "text-gray-600"
//                   }`}
//                 >
//                   {row.Status || "-"}
//                 </td>
//                 <td className="border px-4 py-2">{row.Reason || "-"}</td>
//               </tr>
//             ))
//           )}
//         </tbody>
//       </table> */}
//     </div>
//   );
// }

// export default ReportDisplay;
