import { useState } from 'react';
import { translations } from '../data/mockData';
import Toast from './Toast';

export default function RecommendationCard({ language, onBack }) {
  const t = translations[language];
  const [playing, setPlaying] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  const handleListen = () => {
    setPlaying(true);
    setTimeout(() => setPlaying(false), 3500);
  };

  const handleService = (serviceName) => {
    setToastMsg(`${t.requestReceived} — ${serviceName}`);
  };

  return (
    <div className="screen reco">
      {/* Header */}
      <div className="reco__header">
        <button className="reco__back" onClick={onBack}>{t.back}</button>
        <div className="reco__title">
          {language === 'hi' ? '✅ सिफारिश तैयार' :
           language === 'pa' ? '✅ ਸਿਫ਼ਾਰਸ਼ ਤਿਆਰ' :
           language === 'mr' ? '✅ शिफारस तयार' :
           language === 'ta' ? '✅ பரிந்துரை தயார்' :
           '✅ సిఫారసు సిద్ధం'}
        </div>
      </div>

      {/* Body */}
      <div className="reco__body">
        {/* Product Card — premium */}
        <div className="product-card">
          <div className="product-card__badge">
            🏷️ Syngenta Biologicals
          </div>

          <div className="product-card__image-wrapper">
            <img
              className="product-card__image"
              src="/stress-buster.png"
              alt="Stress Buster product"
            />
          </div>

          <div className="product-card__name">{t.product}</div>
          <div className="product-card__for">{t.recommendedFor}</div>

          {/* Confidence Badge with circular ring */}
          <div className="confidence">
            <div className="confidence__ring">
              <svg viewBox="0 0 36 36">
                <circle className="confidence__ring-bg" cx="18" cy="18" r="16" />
                <circle className="confidence__ring-fill" cx="18" cy="18" r="16" />
              </svg>
            </div>
            <div className="confidence__info">
              <div className="confidence__text">92%</div>
              <div className="confidence__label">
                {language === 'hi' ? 'विश्वसनीयता' :
                 language === 'pa' ? 'ਭਰੋਸੇਯੋਗਤਾ' :
                 language === 'mr' ? 'विश्वासार्हता' :
                 language === 'ta' ? 'நம்பகத்தன்மை' :
                 'విశ్వసనీయత'}
              </div>
            </div>
          </div>
        </div>

        {/* Reason Card */}
        <div className="reason-card">
          <div className="reason-card__title">
            💡 {t.whyThis}
          </div>
          <div className="reason-card__text">{t.reason}</div>
        </div>

        {/* Dosage Card */}
        <div className="dosage-card">
          <div className="dosage-card__title">
            📋 {t.applicationGuide}
          </div>
          <div className="dosage-card__text">{t.dosage}</div>
        </div>

        {/* Listen Button with sound wave animation */}
        <button
          className={`listen-btn ${playing ? 'listen-btn--playing' : ''}`}
          onClick={handleListen}
        >
          {playing ? (
            <>
              <div className="listen-btn__waves">
                <div className="listen-btn__wave-bar" />
                <div className="listen-btn__wave-bar" />
                <div className="listen-btn__wave-bar" />
                <div className="listen-btn__wave-bar" />
                <div className="listen-btn__wave-bar" />
              </div>
              {t.playing}
            </>
          ) : (
            t.listenHindi
          )}
        </button>

        {/* Service Booking */}
        <div>
          <div className="services__title">{t.services}</div>
          <div className="services__grid">
            <button className="service-btn" onClick={() => handleService('Drone')}>
              <span className="service-btn__icon">🚁</span>
              {t.bookDrone}
            </button>
            <button className="service-btn" onClick={() => handleService('IoT')}>
              <span className="service-btn__icon">📡</span>
              {t.bookIoT}
            </button>
            <button className="service-btn" onClick={() => handleService('Expert')}>
              <span className="service-btn__icon">👨‍🌾</span>
              {t.talkExpert}
            </button>
          </div>
        </div>
      </div>

      {/* Toast */}
      {toastMsg && (
        <Toast message={toastMsg} onDone={() => setToastMsg('')} />
      )}
    </div>
  );
}
