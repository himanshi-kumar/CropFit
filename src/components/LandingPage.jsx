import { useState } from 'react';
import { translations, languageOptions } from '../data/mockData';
import WeatherAlert from './WeatherAlert';

export default function LandingPage({ language, onLanguageChange, onMicTap, onDashboard }) {
  const [showLangSheet, setShowLangSheet] = useState(false);
  const [showAlert, setShowAlert] = useState(true);
  const [showCropToast, setShowCropToast] = useState(false);
  const t = translations[language];

  return (
    <div className="screen landing">
      {/* ── Hero Section ── */}
      <div className="landing__hero">
        <div className="landing__hero-bg" />

        <div className="landing__logo">
          <img
            className="landing__logo-img"
            src="/cropfit-logo.png"
            alt="CropFit"
          />
          <span className="landing__logo-text">CropFit</span>
        </div>

        <div className="landing__greeting">{t.greeting}</div>
        <div className="landing__tagline">AI-Powered Crop Advisory · Syngenta Biologicals</div>

        <div className="landing__location">
          <span className="landing__location-dot" />
          {t.location}
        </div>
      </div>

      {/* ── Weather Alert ── */}
      {showAlert && (
        <WeatherAlert
          text={t.weatherAlert}
          subtext={language === 'hi' ? 'IMD चेतावनी · मेरठ क्षेत्र' : 'IMD Alert'}
          type="rain"
          onDismiss={() => setShowAlert(false)}
        />
      )}

      {/* ── Body ── */}
      <div className="landing__body">
        {/* Mic Button with waves */}
        <div className="mic-btn-wrapper">
          <button className="mic-btn" onClick={onMicTap} id="mic-button">
            <div className="mic-waves">
              <div className="mic-wave" />
              <div className="mic-wave" />
              <div className="mic-wave" />
            </div>
            <span className="mic-btn__icon">🎙️</span>
            <span className="mic-btn__label">{t.askCropFit}</span>
          </button>
          <span className="mic-btn__hint">
            {language === 'hi' ? 'बोलें या टाइप करें' :
             language === 'pa' ? 'ਬੋਲੋ ਜਾਂ ਟਾਈਪ ਕਰੋ' :
             language === 'mr' ? 'बोला किंवा टाइप करा' :
             language === 'ta' ? 'பேசுங்கள் அல்லது தட்டச்சு செய்யுங்கள்' :
             'మాట్లాడండి లేదా టైప్ చేయండి'}
          </span>
        </div>

        {/* Secondary Actions */}
        <div className="landing__actions">
          <button
            className="action-btn"
            id="check-crop-btn"
            onClick={() => {
              setShowCropToast(true);
              setTimeout(() => setShowCropToast(false), 2500);
            }}
          >
            <span className="action-btn__icon">📷</span>
            {t.checkCrop}
          </button>
          <button
            className="action-btn"
            id="language-btn"
            onClick={() => setShowLangSheet(true)}
          >
            <span className="action-btn__icon">🌐</span>
            {t.language}
          </button>
        </div>

        {/* Feature Highlights — horizontal scroll */}
        <div className="landing__features">
          <div className="feature-card" onClick={onMicTap}>
            <div className="feature-card__header">
              <span className="feature-card__icon">🧠</span>
              <span className="feature-card__title">
                {language === 'hi' ? 'AI सलाह' :
                 language === 'pa' ? 'AI ਸਲਾਹ' :
                 language === 'mr' ? 'AI सल्ला' :
                 language === 'ta' ? 'AI ஆலோசனை' :
                 'AI సలహా'}
              </span>
            </div>
            <span className="feature-card__desc">
              {language === 'hi' ? 'अपनी फसल की समस्या बताएं, AI समाधान देगा' :
               language === 'pa' ? 'ਆਪਣੀ ਫਸਲ ਦੀ ਸਮੱਸਿਆ ਦੱਸੋ, AI ਹੱਲ ਦੇਵੇਗਾ' :
               language === 'mr' ? 'तुमची पीक समस्या सांगा, AI उपाय देईल' :
               language === 'ta' ? 'உங்கள் பயிர் பிரச்சனையை கூறுங்கள்' :
               'మీ పంట సమస్య చెప్పండి'}
            </span>
          </div>
          <div className="feature-card">
            <div className="feature-card__header">
              <span className="feature-card__icon">⛈️</span>
              <span className="feature-card__title">
                {language === 'hi' ? 'मौसम अलर्ट' :
                 language === 'pa' ? 'ਮੌਸਮ ਅਲਰਟ' :
                 language === 'mr' ? 'हवामान अलर्ट' :
                 language === 'ta' ? 'வானிலை எச்சரிக்கை' :
                 'వాతావరణ హెచ్చరిక'}
              </span>
            </div>
            <span className="feature-card__desc">
              {language === 'hi' ? 'बारिश, पाला, गर्मी — पहले से चेतावनी' :
               language === 'pa' ? 'ਮੀਂਹ, ਪਾਲਾ, ਗਰਮੀ — ਪਹਿਲਾਂ ਚੇਤਾਵਨੀ' :
               language === 'mr' ? 'पाऊस, दंव, उष्णता — आधी चेतावणी' :
               language === 'ta' ? 'மழை, உறைபனி, வெப்பம் — முன் எச்சரிக்கை' :
               'వర్షం, మంచు, వేడి — ముందుగా హెచ్చరిక'}
            </span>
          </div>
          <div className="feature-card">
            <div className="feature-card__header">
              <span className="feature-card__icon">🚁</span>
              <span className="feature-card__title">
                {language === 'hi' ? 'सेवा बुकिंग' :
                 language === 'pa' ? 'ਸੇਵਾ ਬੁਕਿੰਗ' :
                 language === 'mr' ? 'सेवा बुकिंग' :
                 language === 'ta' ? 'சேவை முன்பதிவு' :
                 'సేవ బుకింగ్'}
              </span>
            </div>
            <span className="feature-card__desc">
              {language === 'hi' ? 'ड्रोन, IoT, विशेषज्ञ — एक टैप' :
               language === 'pa' ? 'ਡਰੋਨ, IoT, ਮਾਹਿਰ — ਇੱਕ ਟੈਪ' :
               language === 'mr' ? 'ड्रोन, IoT, तज्ञ — एक टॅप' :
               language === 'ta' ? 'டிரோன், IoT, நிபுணர் — ஒரு தட்டு' :
               'డ్రోన్, IoT, నిపుణుడు — ఒక ట్యాప్'}
            </span>
          </div>
        </div>

        {/* Quick Tips — illustrated */}
        <div className="landing__tips">
          <div className="landing__tips-title">
            💬 {language === 'hi' ? 'ऐसे पूछें' :
                 language === 'pa' ? 'ਇੰਝ ਪੁੱਛੋ' :
                 language === 'mr' ? 'असे विचारा' :
                 language === 'ta' ? 'இப்படி கேளுங்கள்' :
                 'ఇలా అడగండి'}
          </div>
          <div className="tip-card" onClick={onMicTap}>
            <div className="tip-card__icon">🌾</div>
            <div className="tip-card__content">
              <div className="tip-card__text">
                {language === 'hi' ? '"मेरी गेहूं की फसल में पीलापन है"' :
                 language === 'pa' ? '"ਮੇਰੀ ਕਣਕ ਦੀ ਫਸਲ ਵਿੱਚ ਪੀਲਾਪਣ ਹੈ"' :
                 language === 'mr' ? '"माझ्या गव्हाच्या पिकात पिवळेपणा आहे"' :
                 language === 'ta' ? '"என் கோதுமை பயிரில் மஞ்சள் நிறம் உள்ளது"' :
                 '"నా గోధుమ పంటలో పసుపు రంగు ఉంది"'}
              </div>
              <div className="tip-card__subtitle">
                {language === 'hi' ? 'गेहूं · पीलापन · स्ट्रेस' :
                 language === 'pa' ? 'ਕਣਕ · ਪੀਲਾਪਣ · ਸਟ੍ਰੈੱਸ' :
                 language === 'mr' ? 'गहू · पिवळेपणा · ताण' :
                 language === 'ta' ? 'கோதுமை · மஞ்சள் · அழுத்தம்' :
                 'గోధుమ · పసుపు · ఒత్తిడి'}
              </div>
            </div>
            <span className="tip-card__arrow">›</span>
          </div>
          <div className="tip-card" onClick={onMicTap}>
            <div className="tip-card__icon">🐛</div>
            <div className="tip-card__content">
              <div className="tip-card__text">
                {language === 'hi' ? '"कपास पर कीड़े लग रहे हैं"' :
                 language === 'pa' ? '"ਕਪਾਹ \'ਤੇ ਕੀੜੇ ਲੱਗ ਰਹੇ ਹਨ"' :
                 language === 'mr' ? '"कापसावर किडे लागत आहेत"' :
                 language === 'ta' ? '"பருத்தியில் பூச்சிகள் தாக்குகின்றன"' :
                 '"పత్తిపై పురుగులు వస్తున్నాయి"'}
              </div>
              <div className="tip-card__subtitle">
                {language === 'hi' ? 'कपास · कीट · सुरक्षा' :
                 language === 'pa' ? 'ਕਪਾਹ · ਕੀੜੇ · ਸੁਰੱਖਿਆ' :
                 language === 'mr' ? 'कापूस · किडे · संरक्षण' :
                 language === 'ta' ? 'பருத்தி · பூச்சி · பாதுகாப்பு' :
                 'పత్తి · పురుగులు · రక్షణ'}
              </div>
            </div>
            <span className="tip-card__arrow">›</span>
          </div>
        </div>
      </div>

      {/* ── Footer ── */}
      <div className="landing__footer">
        <div className="landing__powered">{t.powered}</div>
        <button className="landing__dashboard-link" onClick={onDashboard}>
          📊 Syngenta Dashboard
        </button>
      </div>

      {/* ── Bottom Nav ── */}
      <div className="bottom-nav">
        <button className="bottom-nav__item bottom-nav__item--active">
          <span className="bottom-nav__icon">🏠</span>
          <span className="bottom-nav__label">
            {language === 'hi' ? 'होम' : language === 'pa' ? 'ਹੋਮ' :
             language === 'mr' ? 'होम' : language === 'ta' ? 'முகப்பு' : 'హోమ్'}
          </span>
        </button>
        <button className="bottom-nav__item" onClick={onMicTap}>
          <span className="bottom-nav__icon">💬</span>
          <span className="bottom-nav__label">
            {language === 'hi' ? 'सलाह' : language === 'pa' ? 'ਸਲਾਹ' :
             language === 'mr' ? 'सल्ला' : language === 'ta' ? 'ஆலோசனை' : 'సలహా'}
          </span>
        </button>
        <button className="bottom-nav__item">
          <span className="bottom-nav__icon">🌤️</span>
          <span className="bottom-nav__label">
            {language === 'hi' ? 'मौसम' : language === 'pa' ? 'ਮੌਸਮ' :
             language === 'mr' ? 'हवामान' : language === 'ta' ? 'வானிலை' : 'వాతావరణం'}
          </span>
        </button>
        <button className="bottom-nav__item">
          <span className="bottom-nav__icon">👤</span>
          <span className="bottom-nav__label">
            {language === 'hi' ? 'प्रोफाइल' : language === 'pa' ? 'ਪ੍ਰੋਫਾਈਲ' :
             language === 'mr' ? 'प्रोफाइल' : language === 'ta' ? 'சுயவிவரம்' : 'ప్రొఫైల్'}
          </span>
        </button>
      </div>

      {/* ── Crop Photo Toast ── */}
      {showCropToast && (
        <div className="toast-container">
          <div className="toast">📷 Camera feature coming soon!</div>
        </div>
      )}

      {/* ── Language Sheet ── */}
      {showLangSheet && (
        <div className="lang-overlay" onClick={() => setShowLangSheet(false)}>
          <div className="lang-sheet" onClick={e => e.stopPropagation()}>
            <div className="lang-sheet__handle" />
            <div className="lang-sheet__title">
              {language === 'hi' ? 'भाषा चुनें' :
               language === 'pa' ? 'ਭਾਸ਼ਾ ਚੁਣੋ' :
               language === 'mr' ? 'भाषा निवडा' :
               language === 'ta' ? 'மொழி தேர்ந்தெடுக்கவும்' :
               'భాష ఎంచుకోండి'}
            </div>
            <div className="lang-sheet__subtitle">
              Choose your preferred language
            </div>
            {languageOptions.map(opt => (
              <button
                key={opt.code}
                className={`lang-option ${language === opt.code ? 'lang-option--active' : ''}`}
                onClick={() => {
                  onLanguageChange(opt.code);
                  setShowLangSheet(false);
                }}
              >
                <span>
                  {opt.label}
                  <span className="lang-option__en"> · {opt.labelEn}</span>
                </span>
                {language === opt.code && (
                  <span className="lang-option__check">✓</span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
