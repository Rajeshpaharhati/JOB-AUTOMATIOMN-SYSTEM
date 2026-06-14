import { useEffect, useState } from "react";
import API from "../services/api";

function History() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    const res = await API.get("/jobs/history");

    setJobs(res.data);
  };

  return (
    <div>
      <h1>Applied Jobs</h1>

      {jobs.map((job, index) => (
        <div key={index}>
          <h3>{job.company}</h3>
          <p>{job.role}</p>
          <p>{job.status}</p>
        </div>
      ))}
    </div> );
}

export default History;