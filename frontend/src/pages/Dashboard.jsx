import React, { useState, useEffect } from 'react';

// Simple animated circular progress component
const CircularProgress = ({ value, max, color, label, icon }) => {
  const radius = 44;
  const stroke = 8;
  const normalizedRadius = radius - stroke * 0.5;
  const circumference = normalizedRadius * 2 * Math.PI;
  const progress = Math.min(value / max, 1);
  const strokeDashoffset = circumference - progress * circumference;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <svg height={radius * 2} width={radius * 2}>
        <circle
          stroke="#e3e8ee"
          fill="none"
          strokeWidth={stroke}
          cx={radius}
          cy={radius}
          r={normalizedRadius}
        />
        <circle
          stroke={color}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference + ' ' + circumference}
          style={{ strokeDashoffset, transition: 'stroke-dashoffset 0.7s cubic-bezier(.4,0,.2,1)' }}
          cx={radius}
          cy={radius}
          r={normalizedRadius}
        />
        <text
          x="50%"
          y="50%"
          textAnchor="middle"
          dy=".3em"
          fontSize="1.3rem"
          fontWeight="700"
          fill={color}
        >
          {icon}
        </text>
      </svg>
      <div style={{ marginTop: 8, fontWeight: 600, color }}>{label}</div>
      <div style={{ fontSize: '1.1rem', color: '#1a2a33' }}>{value}{label === 'Steps' ? '' : label === 'Water' ? ' glasses' : ''}</div>
    </div>
  );
};

const miniChartData = [
  { label: 'M', value: 4000 },
  { label: 'T', value: 6000 },
  { label: 'W', value: 7000 },
  { label: 'T', value: 5000 },
  { label: 'F', value: 8000 },
  { label: 'S', value: 9000 },
  { label: 'S', value: 6500 },
];

const Dashboard = () => {
  const [aiTip, setAiTip] = useState('');
  const [typing, setTyping] = useState(true);
  const [water, setWater] = useState(6);
  const [steps, setSteps] = useState(7200);
  const [sleep, setSleep] = useState(7.5);
  const [mood, setMood] = useState('😊');
  const [name, setName] = useState('');

  useEffect(() => {
    // Simulate AI tip typing
    const tips = [
      'Remember to take deep breaths and stretch every hour!',
      'Hydration boosts your energy. Drink a glass of water now!',
      'A 10-minute walk can improve your mood and focus.',
      'Aim for 7-8 hours of sleep for optimal health.',
      'Celebrate small wins on your health journey!'
    ];
    const tip = tips[Math.floor(Math.random() * tips.length)];
    setTyping(true);
    setAiTip('');
    let i = 0;
    const interval = setInterval(() => {
      setAiTip(tip.slice(0, i));
      i++;
      if (i > tip.length) {
        setTyping(false);
        clearInterval(interval);
      }
    }, 40);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Get username from localStorage if available
    const stored = localStorage.getItem('username');
    if (stored) setName(stored);
  }, []);

  // Quick log actions
  const handleQuickLog = (type) => {
    if (type === 'water') setWater(w => Math.min(w + 1, 12));
    if (type === 'steps') setSteps(s => s + 500);
    if (type === 'mood') setMood(mood === '😊' ? '😃' : mood === '😃' ? '🙂' : '😊');
  };

  // Mini chart max
  const maxSteps = Math.max(...miniChartData.map(d => d.value), steps);

  return (
    <div className="main-content-area">
      <div className="card-section">
        {/* Greeting and date */}
        <div style={{
          width: '100%',
          padding: '2.2rem 2rem 0.5rem 2rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          boxSizing: 'border-box',
          maxWidth: 1200,
          margin: '0 auto',
        }}>
          <div style={{ fontSize: '2.1rem', fontWeight: 800, letterSpacing: 0.5, color: '#2196f3' }}>
            Welcome!
          </div>
          <div style={{ fontSize: '1.1rem', fontWeight: 600, color: '#1769aa' }}>
            {new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })}
          </div>
        </div>
        {/* Motivational Quote Banner */}
        <div style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          margin: '0',
          marginBottom: '2.5rem',
          marginTop: '0.5rem',
        }}>
          <div style={{
            background: 'linear-gradient(90deg, #2196f3 0%, #00bcd4 100%)',
            color: '#fff',
            borderRadius: 18,
            boxShadow: '0 4px 24px rgba(33,150,243,0.09)',
            padding: '1.1rem 2.5rem',
            fontWeight: 700,
            fontSize: '1.18rem',
            textAlign: 'center',
            maxWidth: 700,
            width: '100%',
          }}>
            "Your health journey is unique. Make today count!"
          </div>
        </div>
        {/* Today's Health Overview Card at the top */}
        <div style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          marginBottom: '2.5rem',
        }}>
          <div style={{
            background: '#fff',
            borderRadius: 22,
            boxShadow: '0 4px 24px rgba(33,150,243,0.09)',
            padding: '2.2rem 2.5rem 2rem 2.5rem',
            minWidth: 340,
            maxWidth: 700,
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}>
            <img src={`https://api.dicebear.com/7.x/thumbs/svg?seed=${name || 'user'}`} alt="avatar" style={{ width: 64, height: 64, borderRadius: '50%', marginBottom: 12, border: '3px solid #e3e8ee' }} />
            <div style={{ fontWeight: 700, color: '#2196f3', fontSize: '1.25rem', marginBottom: 18 }}>Today's Health Overview</div>
            <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap', justifyContent: 'center', width: '100%' }}>
              <CircularProgress value={steps} max={10000} color="#2196f3" label="Steps" icon="👟" />
              <CircularProgress value={water} max={12} color="#00bcd4" label="Water" icon="💧" />
              <CircularProgress value={sleep} max={8} color="#1769aa" label="Sleep" icon="🛌" />
              <CircularProgress value={mood === '😃' ? 8 : mood === '😊' ? 6 : mood === '🙂' ? 4 : 2} max={8} color="#ffb300" label="Mood" icon={mood} />
            </div>
          </div>
        </div>
        {/* Two cards below: AI Health Assistant and Quick Actions */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'stretch',
            gap: '2.5rem',
            maxWidth: 900,
            margin: '0 auto',
            padding: '0 2rem 3rem 2rem',
            flexWrap: 'wrap',
          }}
        >
          {/* AI Health Assistant */}
          <div style={{
            background: 'linear-gradient(120deg, #e3f2fd 0%, #fff 100%)',
            borderRadius: 22,
            boxShadow: '0 4px 24px rgba(33,150,243,0.09)',
            padding: '2.2rem 1.5rem 1.5rem 1.5rem',
            minWidth: 320,
            minHeight: 340,
            flex: '1 1 340px',
            maxWidth: 370,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            position: 'relative',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
              <span style={{ fontSize: '2rem' }}>🤖</span>
              <span style={{ fontWeight: 700, fontSize: '1.2rem', color: '#2196f3' }}>AI Health Assistant</span>
            </div>
            <div style={{
              background: '#fff',
              borderRadius: 14,
              padding: '1.1rem 1.2rem',
              fontSize: '1.13rem',
              color: '#1769aa',
              minHeight: 60,
              boxShadow: '0 2px 8px rgba(33,150,243,0.07)',
              marginBottom: 10,
              width: '100%',
              position: 'relative',
            }}>
              {aiTip}
              {typing && <span className="typing-dots">&nbsp;●●●</span>}
            </div>
            <div style={{ fontSize: '1.05rem', color: '#5a7a8c', marginTop: 8 }}>
              Your daily tip, powered by AI.
            </div>
          </div>

          {/* Quick Actions & Trends */}
          <div style={{
            background: '#fff',
            borderRadius: 22,
            boxShadow: '0 4px 24px rgba(33,150,243,0.09)',
            padding: '2.2rem 1.5rem 1.5rem 1.5rem',
            minWidth: 320,
            minHeight: 340,
            flex: '1 1 340px',
            maxWidth: 370,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            position: 'relative',
          }}>
            <div style={{ fontWeight: 700, fontSize: '1.2rem', color: '#2196f3', marginBottom: 10 }}>Quick Actions</div>
            <div style={{ display: 'flex', gap: 12, marginBottom: 18 }}>
              <button className="quick-log-btn" onClick={() => handleQuickLog('water')} style={{ fontSize: '1.1rem' }}>💧 Log Water</button>
              <button className="quick-log-btn" onClick={() => handleQuickLog('steps')} style={{ fontSize: '1.1rem' }}>👟 Log Steps</button>
              <button className="quick-log-btn" onClick={() => handleQuickLog('mood')} style={{ fontSize: '1.1rem' }}>{mood} Log Mood</button>
            </div>
            <div style={{ fontWeight: 700, fontSize: '1.1rem', color: '#1769aa', marginBottom: 8 }}>Weekly Steps</div>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 60, marginBottom: 8 }}>
              {miniChartData.map((d, i) => (
                <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div style={{
                    width: 18,
                    height: `${Math.round((d.value / maxSteps) * 48) + 8}px`,
                    background: d.value === Math.max(...miniChartData.map(x => x.value)) ? '#2196f3' : '#e3e8ee',
                    borderRadius: 6,
                    marginBottom: 2,
                    transition: 'height 0.5s',
                  }} />
                  <div style={{ fontSize: '0.95rem', color: '#5a7a8c' }}>{d.label}</div>
                </div>
              ))}
            </div>
            <div style={{ fontSize: '1.05rem', color: '#5a7a8c' }}>
              This week: <span style={{ color: '#2196f3', fontWeight: 700 }}>{miniChartData.reduce((a, b) => a + b.value, 0)} steps</span>
            </div>
          </div>
        </div>
      </div>
      {/* Typing dots animation and responsive styles */}
      <style>{`
        .typing-dots {
          font-size: 1.3rem;
          letter-spacing: 2px;
          animation: blink 1.2s infinite;
        }
        @keyframes blink {
          0%, 100% { opacity: 0.2; }
          20% { opacity: 1; }
          40% { opacity: 0.2; }
          60% { opacity: 1; }
          80% { opacity: 0.2; }
        }
        .quick-log-btn {
          background: #e3f2fd;
          color: #2196f3;
          border: none;
          border-radius: 8px;
          padding: 0.7rem 1.3rem;
          font-size: 1.08rem;
          font-weight: 700;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.3rem;
          transition: background 0.2s, color 0.2s, transform 0.2s;
        }
        .quick-log-btn:hover {
          background: #2196f3;
          color: #fff;
          transform: scale(1.06);
        }
        @media (max-width: 900px) {
          .dashboard-main-cards-row {
            flex-direction: column !important;
            align-items: center !important;
            gap: 2rem !important;
          }
        }
        @media (max-width: 700px) {
          .dashboard-main-cards-row {
            flex-direction: column !important;
            align-items: center !important;
            gap: 1.5rem !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;