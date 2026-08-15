export default function WeatherAlert({ text, subtext, type = 'rain', onDismiss }) {
  const icon = type === 'frost' ? '❄️' : '🌧️';
  const cls = type === 'frost' ? 'weather-alert weather-alert--frost' : 'weather-alert';

  return (
    <div className={cls}>
      <span className="weather-alert__icon">{icon}</span>
      <div className="weather-alert__content">
        <div className="weather-alert__text">{text}</div>
        {subtext && <div className="weather-alert__subtext">{subtext}</div>}
      </div>
      <button
        className="weather-alert__close"
        onClick={onDismiss}
        aria-label="Dismiss alert"
      >
        ✕
      </button>
    </div>
  );
}
