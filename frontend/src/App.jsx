import { useState } from "react";
import jobs from "../../data/jobs.json";
import "./App.css";

const CITY_ALIASES = {
  bangalore: "Bengaluru",
  gurgaon: "Gurugram",
  delhi: "New Delhi",
  "navi mumbai": "Mumbai",
};

const normalizeCity = (city) => {
  const normalized = city.trim().toLowerCase();

  return (
    CITY_ALIASES[normalized] ||
    normalized.replace(/\b\w/g, (char) => char.toUpperCase())
  );
};

function App() {
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("");

  const cities = [
    ...new Set(jobs.map((job) => normalizeCity(job.city))),
  ].sort();

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch = `${job.title} ${job.company}`
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCity =
      city === "" || normalizeCity(job.city) === city;

    const isFresher = (job.experience || "")
      .toLowerCase()
      .includes("fresher");

    return matchesSearch && matchesCity && isFresher;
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
            <option key={item} value={item}>
              {item}
            </option>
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
              <span>📍 {normalizeCity(job.city)}</span>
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