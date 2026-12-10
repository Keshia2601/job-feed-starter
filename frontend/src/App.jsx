import { useState } from "react";
import jobs from "../../data/jobs.json";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("");

  const cities = [...new Set(jobs.map((job) => job.city))].sort();

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch = `${job.title} ${job.company}`
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCity = city === "" || job.city === city;

    return matchesSearch && matchesCity &&
      (job.experience || "").toLowerCase().includes("fresher");
  });

  return (
    <main className="container">
      <header>
        <h1>FreshStart</h1>
        <p>Find your next opportunity.</p>
      </header>

      <section className="filters">
        <input
          type="text"
          placeholder="Search job title or company..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={city} onChange={(e) => setCity(e.target.value)}>
          <option value="">All cities</option>
          {cities.map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>
      </section>

      <p className="count">{filteredJobs.length} jobs found</p>

      <section className="jobs">
        {filteredJobs.map((job) => (
          <article className="job-card" key={job.id}>
            <h2>{job.title}</h2>
            <p>{job.company}</p>
            <div className="details">
              <span>📍 {job.city}</span>
              <span>{job.experience}</span>
            </div>
            <a href={job.url} target="_blank" rel="noreferrer">
              Apply Now →
            </a>
          </article>
        ))}
      </section>

      {filteredJobs.length === 0 && (
        <p className="empty">No matching jobs found.</p>
      )}
    </main>
  );
}

export default App;