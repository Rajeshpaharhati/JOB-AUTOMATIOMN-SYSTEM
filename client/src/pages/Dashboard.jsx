import { useState } from "react";
import API from "../services/api";

function Dashboard() {
  const [keyword, setKeyword] = useState("");
  const [resume, setResume] = useState(null);

  const uploadResume = async () => {
    const formData = new FormData();

    formData.append("resume", resume);

    const res = await API.post(
      "/resume/upload",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    return res.data.file;
  };

  const startAutomation = async () => {
    try {
      if (!resume) {
        return alert("Please upload resume");
      }

      const uploadedResume = await uploadResume();

      await API.post("/jobs/apply", {
        keyword,
        resume: uploadedResume,
      });

      alert("Automation Started");
    } catch (error) {
      console.log(error);

      alert("Automation Failed");
    }
  };

  return (
    <div style={styles.container}>
      <h1>Job Automation Dashboard</h1>

      <input
        type="text"
        placeholder="Enter Job Keyword"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        style={styles.input}
      />

      <input
        type="file"
        onChange={(e) => setResume(e.target.files[0])}
      />

      <button onClick={startAutomation}>
        Start Automation
      </button>
    </div>
  );
}

const styles = {
  container: {
    padding: "40px",
  },

  input: {
    padding: "10px",
    marginBottom: "20px",
    display: "block",
  },
};

export default Dashboard;