import React, { useEffect, useState } from "react";
import axios from "axios";

const TrackerTable = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(
          `${process.env.REACT_APP_API_BASE_URL}/api/track/`
        );
        setData(res.data);
      } catch (err) {
        console.error("Error fetching data:", err);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 5000); // auto refresh every 5s
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-semibold mb-6 text-center text-blue-600">
        📍 IoT Tracker Dashboard
      </h1>
      <div className="overflow-x-auto shadow-lg rounded-lg bg-white">
        <table className="min-w-full text-sm text-gray-800">
          <thead className="bg-blue-100 text-blue-800 uppercase">
            <tr>
              <th className="px-6 py-3 text-left">Device ID</th>
              <th className="px-6 py-3 text-left">Latitude</th>
              <th className="px-6 py-3 text-left">Longitude</th>
              <th className="px-6 py-3 text-left">Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {data.length > 0 ? (
              data.map((loc) => (
                <tr
                  key={loc.id}
                  className="border-b hover:bg-blue-50 transition-colors"
                >
                  <td className="px-6 py-3">{loc.device_id}</td>
                  <td className="px-6 py-3">{loc.latitude}</td>
                  <td className="px-6 py-3">{loc.longitude}</td>
                  <td className="px-6 py-3">
                    {new Date(loc.timestamp).toLocaleString()}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center py-6 text-gray-500">
                  No data available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TrackerTable;
