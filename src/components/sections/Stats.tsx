import { Counter } from "../Counter";

const STATS = [
  { to: 51, label: "Project Delivered" },
  { to: 4, label: "Award Won" },
  { to: 3, suffix: "M", label: "Video Views" },
  { to: 38, label: "Project Delivered" },
];

export function Stats() {
  return (
    <section className="stats">
      <div className="container stats-box">
        {STATS.map((s, i) => (
          <div key={i} className="stat">
            <div className="stat-row">
              <Counter to={s.to} suffix={s.suffix} />
              <span className="stat-plus">+</span>
            </div>
            <h3>{s.label}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
