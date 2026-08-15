import { dashboardData } from '../data/mockData';

export default function Dashboard({ onBack }) {
  const d = dashboardData;
  const maxReq = Math.max(...d.regions.map(r => r.requests));

  return (
    <div className="screen dashboard">
      {/* Header */}
      <div className="dashboard__header">
        <button className="dashboard__back" onClick={onBack}>← Back</button>
        <div className="dashboard__logo">
          <span className="dashboard__logo-text">🌱 Syngenta Biologicals</span>
          <span className="dashboard__logo-sub">Internal Insights Dashboard</span>
        </div>
      </div>

      <div className="dashboard__body">
        {/* Stat Cards */}
        <div className="stat-row">
          <div className="stat-card">
            <div className="stat-card__value">{d.totalRequests.toLocaleString()}</div>
            <div className="stat-card__label">Requests this month</div>
          </div>
          <div className="stat-card">
            <div className="stat-card__value">{d.confidenceAbove70}%</div>
            <div className="stat-card__label">Reco ≥70% confidence</div>
          </div>
        </div>

        <div className="stat-row">
          <div className="stat-card">
            <div className="stat-card__value">{d.avgConfidence}%</div>
            <div className="stat-card__label">Avg confidence score</div>
          </div>
          <div className="stat-card">
            <div className="stat-card__value" style={{ fontSize: '20px' }}>{d.topProduct}</div>
            <div className="stat-card__label">Top recommended product</div>
          </div>
        </div>

        {/* Bar Chart */}
        <div className="chart-card">
          <div className="chart-card__title">📊 Regional Request Volume</div>
          {d.regions.map((r, i) => (
            <div className="chart-bar-row" key={r.name}>
              <span className="chart-bar__label">{r.name}</span>
              <div className="chart-bar__track">
                <div
                  className="chart-bar__fill"
                  style={{
                    '--bar-w': `${(r.requests / maxReq) * 100}%`,
                    background: `linear-gradient(90deg, ${r.color}, ${r.color}dd)`,
                    animationDelay: `${i * 0.15}s`,
                  }}
                >
                  {r.requests}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Crop Distribution */}
        <div className="chart-card">
          <div className="chart-card__title">🌾 Crop Distribution</div>
          <div className="crop-dist">
            {d.cropDistribution.map(c => (
              <div className="crop-pill" key={c.crop}>
                <div className="crop-pill__pct">{c.pct}%</div>
                <div className="crop-pill__name">{c.crop}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="activity-card">
          <div className="activity-card__title">⚡ Recent Activity</div>
          {d.recentActivity.map((item, i) => (
            <div className="activity-item" key={i}>
              <span className="activity-item__dot" />
              <span className="activity-item__time">{item.time}</span>
              <span className="activity-item__event">{item.event}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
