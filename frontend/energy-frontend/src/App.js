import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [jobs, setJobs] = useState([]);
  const [result, setResult] = useState("");

  // ✅ Random job generator
  const generateRandomJobs = () => {
    const randomCount = Math.floor(Math.random() * 5) + 3;
    const newJobs = Array.from({ length: randomCount }, (_, i) => ({
      id: i + 1,
      name: `Job ${String.fromCharCode(65 + i)}`,
      users: Math.floor(Math.random() * 50) + 10,
      energy: Math.floor(Math.random() * 20) + 5,
    }));
    setJobs(newJobs);
    setResult("");
  };

  // ✅ Add new custom job
  const addCustomJob = () => {
    const newJob = {
      id: jobs.length + 1,
      name: `Job ${String.fromCharCode(65 + jobs.length)}`,
      users: 10,
      energy: 5,
    };
    setJobs([...jobs, newJob]);
  };

  // ✅ Clear all jobs
  const clearJobs = () => {
    setJobs([]);
    setResult("");
  };

  // ✅ Handle job input change
  const handleInputChange = (index, field, value) => {
    const updatedJobs = [...jobs];
    updatedJobs[index][field] = value;
    setJobs(updatedJobs);
  };

  // ✅ Run scheduler
  const runScheduler = async () => {
    console.log("✅ Run Scheduler clicked!");
    try {
      const response = await axios.post("http://127.0.0.1:5000/schedule", { jobs });
      setResult(response.data.result);
    } catch (error) {
      console.error("Backend not responding:", error);
      setResult("⚠️ Backend not responding. Make sure Flask is running.");
    }
  };

  return (
    <div className="app-container">
      <h1>⚡ Energy Efficient Task Scheduler</h1>

      <div className="btn-group">
        <button className="action-btn" onClick={generateRandomJobs}>
           Random Jobs
        </button>
        <button className="action-btn" onClick={addCustomJob}>
           Add Job
        </button>
        <button className="action-btn" onClick={clearJobs}>
           Clear
        </button>
        <button className="scheduler-btn" onClick={runScheduler}>
           Schedule
        </button>
      </div>

      {jobs.length > 0 && (
        <div className="scroll-container">
          <table className="job-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Job Name</th>
                <th>Users</th>
                <th>Energy (kWh)</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map((job, index) => (
                <tr key={job.id}>
                  <td>{job.id}</td>
                  <td>
                    <input
                      value={job.name}
                      onChange={(e) =>
                        handleInputChange(index, "name", e.target.value)
                      }
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={job.users}
                      onChange={(e) =>
                        handleInputChange(index, "users", e.target.value)
                      }
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={job.energy}
                      onChange={(e) =>
                        handleInputChange(index, "energy", e.target.value)
                      }
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {result && (
        <div className="result-box">
          <h3>📊 Server Scheduling Result</h3>
          <pre>{result}</pre>
        </div>
      )}
    </div>
  );
}

export default App;
