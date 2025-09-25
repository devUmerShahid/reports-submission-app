import React, { useEffect, useState } from "react";

function ReportDisplay() {
  const [reportData, setReportData] = useState([]);
  const [fileName, setFileName] = useState("Test Report");


  useEffect(() => {
    const data = localStorage.getItem("reportData");
      const storedFileName = localStorage.getItem("uploadedFileName");

    if (data) {
      setReportData(JSON.parse(data));
    }

    if (storedFileName) {
    setFileName(storedFileName);
  }
  }, []);

  return (
    <div className="p-10 bg-sky-50 rounded-md shadow-xl w-4/5">
      <h2 className="text-2xl font-bold mb-6 text-center">
  {fileName} Results
</h2>


      {
      <table className="min-w-full border border-gray-300">
  <thead>
    <tr className="bg-gray-200">
      <th className="border px-4 py-2">#</th>
      <th className="border px-4 py-2">Test Case</th>
      <th className="border px-4 py-2">Description</th>
      <th className="border px-4 py-2">Elapsed</th> {/* NEW */}
      <th className="border px-4 py-2">Status</th>
      <th className="border px-4 py-2">Reason</th>
    </tr>
  </thead>
  <tbody>
    {reportData.length === 0 ? (
      <tr>
        <td colSpan="6" className="text-center py-4">
          No report data found.
        </td>
      </tr>
    ) : (
      reportData.map((row, index) => (
        <tr key={index} className="text-center">
          <td className="border px-4 py-2">{index + 1}</td>
          <td className="border px-4 py-2">{row["Test Case"] || "-"}</td>
          <td className="border px-4 py-2">{row["Description"] || "-"}</td>
          <td className="border px-4 py-2">{row["Elapsed"] || "-"}</td> {/* NEW */}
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
          <td className="border px-4 py-2">{row.Reason || "-"}</td>
        </tr>
      ))
    )}
  </tbody>
</table>

      
      /* <table className="min-w-full border border-gray-300">
        <thead>
          <tr className="bg-gray-200">
            <th className="border px-4 py-2">#</th>
            <th className="border px-4 py-2">Test Case</th>
            <th className="border px-4 py-2">Description</th>
            <th className="border px-4 py-2">Status</th>
            <th className="border px-4 py-2">Reason</th>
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
                <td className="border px-4 py-2">{row["Test Case"] || "-"}</td>
                <td className="border px-4 py-2">{row["Description"] || "-"}</td>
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
                <td className="border px-4 py-2">{row.Reason || "-"}</td>
              </tr>
            ))
          )}
        </tbody>
      </table> */}
    </div>
  );
}

export default ReportDisplay;
