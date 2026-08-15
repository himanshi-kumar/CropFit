import { useState, useEffect, useRef } from 'react';
import { translations, chatScript } from '../data/mockData';

export default function ChatScreen({ language, onBack, onComplete }) {
  const t = translations[language];
  const script = chatScript[language];
  const [messages, setMessages] = useState([]);
  const [msgIndex, setMsgIndex] = useState(0);
  const [showTyping, setShowTyping] = useState(false);
  const [inputVal, setInputVal] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, showTyping]);

  // Start by showing first farmer message after a brief delay
  useEffect(() => {
    const timer = setTimeout(() => {
      setMessages([script[0]]);
      setMsgIndex(1);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  // When a farmer message is added, show bot reply after a delay
  useEffect(() => {
    if (msgIndex > 0 && msgIndex < script.length && script[msgIndex].sender === 'bot') {
      setShowTyping(true);
      const timer = setTimeout(() => {
        setShowTyping(false);
        setMessages(prev => [...prev, script[msgIndex]]);
        setMsgIndex(prev => prev + 1);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [msgIndex, script]);

  const handleSend = () => {
    if (msgIndex >= script.length) {
      onComplete();
      return;
    }
    const current = script[msgIndex];
    if (current.sender === 'farmer') {
      setMessages(prev => [...prev, current]);
      setMsgIndex(prev => prev + 1);
      setInputVal('');
    } else {
      onComplete();
    }
  };

  // Auto-advance to recommendation after all messages
  useEffect(() => {
    if (msgIndex >= script.length && messages.length === script.length) {
      const timer = setTimeout(() => onComplete(), 2200);
      return () => clearTimeout(timer);
    }
  }, [msgIndex, messages, script, onComplete]);

  const getTimeStr = (i) => {
    const mins = ['2:31 PM', '2:31 PM', '2:32 PM'];
    return mins[i] || '2:32 PM';
  };

  return (
    <div className="screen chat">
      {/* Header */}
      <div className="chat__header">
        <button className="chat__back" onClick={onBack}>{t.back}</button>
        <div className="chat__header-info">
          <div className="chat__title">🌱 CropFit AI</div>
          <div className="chat__status">
            <span className="chat__status-dot" />
            {language === 'hi' ? 'ऑनलाइन · तैयार' :
             language === 'pa' ? 'ਔਨਲਾਈਨ · ਤਿਆਰ' :
             language === 'mr' ? 'ऑनलाइन · तयार' :
             language === 'ta' ? 'ஆன்லைன் · தயார்' :
             'ఆన్‌లైన్ · సిద్ధం'}
          </div>
        </div>
        <img className="chat__avatar" src="/cropfit-logo.png" alt="CropFit" />
      </div>

      {/* Messages */}
      <div className="chat__messages">
        {/* Context chip */}
        <div className="chat__context">
          🌾 {language === 'hi' ? 'गेहूं · मेरठ, UP · रबी सीज़न' :
               language === 'pa' ? 'ਕਣਕ · ਲੁਧਿਆਣਾ · ਰਬੀ ਸੀਜ਼ਨ' :
               language === 'mr' ? 'गहू · नाशिक · रब्बी हंगाम' :
               language === 'ta' ? 'கோதுமை · கோயம்புத்தூர் · ரபி' :
               'గోధుమ · వరంగల్ · రబీ సీజన్'}
        </div>

        {messages.map((msg, i) => (
          <div
            key={i}
            className={`bubble bubble--${msg.sender === 'farmer' ? 'farmer' : 'bot'}`}
          >
            {msg.sender === 'bot' && (
              <div className="bubble__header">
                <span className="bubble__sender">CropFit AI</span>
                <span className="bubble__ai-badge">AI</span>
              </div>
            )}
            {msg.text}
            <div className="bubble__timestamp">{getTimeStr(i)}</div>
          </div>
        ))}

        {showTyping && (
          <div className="typing">
            <div className="typing__dots">
              <div className="typing__dot" />
              <div className="typing__dot" />
              <div className="typing__dot" />
            </div>
            <span className="typing__label">{t.cropFitThinking}</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Bar */}
      <div className="chat__input-bar">
        <button className="chat__mic-small">🎙️</button>
        <input
          className="chat__input"
          type="text"
          placeholder={t.typeMessage}
          value={inputVal}
          onChange={e => setInputVal(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSend()}
        />
        <button className="chat__send" onClick={handleSend}>
          ➤
        </button>
      </div>
    </div>
  );
}
