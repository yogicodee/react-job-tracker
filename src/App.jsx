import { useState, useEffect } from "react";

export default function App() {
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState({
    company: "",
    role: "",
    status: "Applied",
  });

  // Load dari localStorage
  useEffect(() => {
    const saved = localStorage.getItem("jobs");
    if (saved) setJobs(JSON.parse(saved));
  }, []);

  // Save ke localStorage
  useEffect(() => {
    localStorage.setItem("jobs", JSON.stringify(jobs));
  }, [jobs]);

  const addJob = () => {
    if (!form.company || !form.role) return;
    setJobs([...jobs, { ...form, id: Date.now() }]);
    setForm({ company: "", role: "", status: "Applied" });
  };

  const deleteJob = (id) => {
    setJobs(jobs.filter((job) => job.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-2xl mx-auto bg-white p-6 rounded-2xl shadow-lg">
        <h1 className="text-3xl font-bold mb-6 text-center">
          Job Application Tracker 🚀
        </h1>

        {/* FORM */}
        <div className="grid gap-3 mb-6">
          <input
            type="text"
            placeholder="Company"
            value={form.company}
            onChange={(e) =>
              setForm({ ...form, company: e.target.value })
            }
            className="border p-2 rounded-lg"
          />

          <input
            type="text"
            placeholder="Role"
            value={form.role}
            onChange={(e) =>
              setForm({ ...form, role: e.target.value })
            }
            className="border p-2 rounded-lg"
          />

          <select
            value={form.status}
            onChange={(e) =>
              setForm({ ...form, status: e.target.value })
            }
            className="border p-2 rounded-lg"
          >
            <option>Applied</option>
            <option>Interview</option>
            <option>Offer</option>
            <option>Rejected</option>
          </select>

          <button
            onClick={addJob}
            className="bg-blue-500 text-white p-2 rounded-lg hover:bg-blue-600"
          >
            Add Job
          </button>
        </div>

        {/* LIST */}
        <div className="space-y-3">
          {jobs.length === 0 && (
            <p className="text-gray-500 text-center">
              No applications yet
            </p>
          )}

          {jobs.map((job) => (
            <div
              key={job.id}
              className="flex justify-between items-center border p-4 rounded-xl"
            >
              <div>
                <p className="font-semibold">{job.company}</p>
                <p className="text-sm text-gray-600">{job.role}</p>
                <span className="text-xs bg-gray-200 px-2 py-1 rounded">
                  {job.status}
                </span>
              </div>

              <button
                onClick={() => deleteJob(job.id)}
                className="text-red-500 hover:text-red-700"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}