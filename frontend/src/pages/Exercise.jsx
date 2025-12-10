import React, { useState } from 'react';

const EXERCISES = [
  { name: 'Yoga', desc: 'Improves flexibility and mindfulness.' },
  { name: 'Jump Rope', desc: 'Great for cardio and coordination.' },
  { name: 'Deadlift', desc: 'Builds strength and power.' },
  { name: 'Cycling', desc: 'Boosts endurance and leg strength.' },
  { name: 'Plank', desc: 'Strengthens core and stability.' },
  { name: 'Swimming', desc: 'Full-body workout, easy on joints.' },
];
const PRESET_DURATIONS = [10, 20, 30];

function ExerciseCard({ exercise, streak, onLog }) {
  const [duration, setDuration] = useState('');
  const [timer, setTimer] = useState(0);
  const [timerActive, setTimerActive] = useState(false);

  React.useEffect(() => {
    let interval;
    if (timerActive) {
      interval = setInterval(() => setTimer(t => t + 1), 1000);
    } else if (!timerActive && timer !== 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [timerActive, timer]);

  const handlePreset = (min) => {
    setDuration(min);
    setTimer(min * 60);
    setTimerActive(false);
  };

  const handleStart = () => setTimerActive(true);
  const handleStop = () => setTimerActive(false);
  const handleReset = () => { setTimer(0); setTimerActive(false); };

  // Timer display
  const min = Math.floor(timer / 60);
  const sec = timer % 60;
  const timerDisplay = `${min}:${sec.toString().padStart(2, '0')}`;

  return (
    <div className="exercise-card clean">
      {/* Streak Banner */}
      <div className="streak-banner flashing">
        {streak < 5 ? (
          <>
            <b>{streak}-day streak!</b> {5 - streak} more to unlock <span role="img" aria-label="fire">🔥</span>!
          </>
        ) : (
          <b>{exercise.name}: {streak}-day streak!</b>
        )}
      </div>
      <div className="exercise-title">{exercise.name}</div>
      <div className="exercise-desc">{exercise.desc}</div>
      {/* Duration & Timer */}
      <div className="duration-row">
        <div className="preset-btns">
          {PRESET_DURATIONS.map(d => (
            <button key={d} className="preset-btn" onClick={() => handlePreset(d)}>{d} min</button>
          ))}
        </div>
        <input
          className="duration-input"
          type="number"
          min={1}
          max={180}
          value={duration}
          onChange={e => setDuration(e.target.value)}
          placeholder="Custom min"
        />
      </div>
      <div className="timer-row">
        <span className="timer-display">{timerDisplay}</span>
        <button className="timer-btn start" onClick={handleStart} disabled={timerActive}>Start</button>
        <button className="timer-btn stop" onClick={handleStop} disabled={!timerActive}>Stop</button>
        <button className="timer-btn reset" onClick={handleReset}>Reset</button>
      </div>
      <button className="log-btn" onClick={onLog}>Log Workout</button>
    </div>
  );
}

const Exercise = () => {
  // Example streaks for demo
  const [streaks, setStreaks] = useState([3, 7, 2, 5, 1, 4]);

  const handleLog = idx => {
    setStreaks(s => s.map((v, i) => i === idx ? v + 1 : v));
  };

  return (
    <div className="card-section">
      <div className="exercise-dashboard">
        <h2 style={{ color: '#2196f3', fontWeight: 800, marginBottom: 32, textAlign: 'center' }}>Smart Exercise Logger</h2>
        <div className="exercise-cards-stack">
          {EXERCISES.map((ex, i) => (
            <div className="exercise-card-panel" key={ex.name}>
              <ExerciseCard exercise={ex} streak={streaks[i]} onLog={() => handleLog(i)} />
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .exercise-dashboard {
          max-width: 900px;
          margin: 0 auto;
          padding: 2.5rem 1rem 3rem 1rem;
          background: #f4faff;
          min-height: 100vh;
        }
        .exercise-cards-stack {
          display: flex;
          flex-direction: column;
          gap: 2.5rem;
          align-items: center;
        }
        .exercise-card-panel {
          width: 100%;
          max-width: 600px;
          background: #fff;
          border-radius: 32px;
          box-shadow: 0 8px 32px rgba(33,150,243,0.13);
          border: 2px solid #e3e8ee;
          padding: 2.5rem 2rem 2rem 2rem;
          display: flex;
          justify-content: center;
          align-items: center;
        }
        .exercise-card.clean {
          background: transparent;
          border: none;
          box-shadow: none;
          border-radius: 0;
          padding: 0;
          min-width: 0;
          max-width: 100%;
          width: 100%;
          min-height: 0;
          align-items: center;
        }
        .exercise-title {
          font-size: 1.5rem;
          font-weight: 800;
          color: #2196f3;
          margin-bottom: 0.4rem;
          text-align: center;
        }
        .exercise-desc {
          font-size: 1.08rem;
          color: #5a7a8c;
          margin-bottom: 1.2rem;
          text-align: center;
        }
        .streak-banner {
          background: linear-gradient(90deg, #2196f3 0%, #00bcd4 100%);
          color: #fff;
          font-weight: 700;
          font-size: 1.08rem;
          border-radius: 14px;
          padding: 0.7rem 1.5rem;
          margin-bottom: 1.3rem;
          text-align: center;
          width: 100%;
        }
        .flashing {
          animation: flash 1.2s infinite alternate;
        }
        @keyframes flash {
          0% { box-shadow: 0 0 0 0 #2196f3; }
          100% { box-shadow: 0 0 18px 2px #00bcd4; }
        }
        .duration-row {
          display: flex;
          align-items: center;
          gap: 0.7rem;
          margin-bottom: 1.2rem;
          justify-content: center;
        }
        .preset-btns {
          display: flex;
          gap: 0.4rem;
        }
        .preset-btn {
          background: #e3f2fd;
          color: #2196f3;
          border: none;
          border-radius: 10px;
          padding: 0.5rem 1.1rem;
          font-size: 1.08rem;
          font-weight: 700;
          cursor: pointer;
        }
        .preset-btn:hover {
          background: #2196f3;
          color: #fff;
        }
        .duration-input {
          width: 90px;
          padding: 0.5rem 0.9rem;
          border-radius: 10px;
          border: 1px solid #e3e8ee;
          font-size: 1.08rem;
        }
        .timer-row {
          display: flex;
          align-items: center;
          gap: 0.7rem;
          margin-bottom: 1.2rem;
          justify-content: center;
        }
        .timer-display {
          font-size: 1.25rem;
          font-weight: 700;
          color: #2196f3;
          min-width: 60px;
          text-align: center;
        }
        .timer-btn {
          background: #e3f2fd;
          color: #2196f3;
          border: none;
          border-radius: 10px;
          padding: 0.5rem 1.1rem;
          font-size: 1.08rem;
          font-weight: 700;
          cursor: pointer;
        }
        .timer-btn.start:disabled, .timer-btn.stop:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        .timer-btn.start:hover:not(:disabled) {
          background: #2196f3;
          color: #fff;
        }
        .timer-btn.stop:hover:not(:disabled) {
          background: #ffb300;
          color: #fff;
        }
        .timer-btn.reset:hover {
          background: #00bcd4;
          color: #fff;
        }
        .log-btn {
          background: linear-gradient(90deg, #2196f3 0%, #00bcd4 100%);
          color: #fff;
          border: none;
          border-radius: 14px;
          padding: 0.8rem 2rem;
          font-size: 1.15rem;
          font-weight: 700;
          cursor: pointer;
          margin-top: 0.7rem;
          width: 100%;
          box-shadow: 0 2px 8px rgba(33,150,243,0.10);
          transition: background 0.2s, color 0.2s, transform 0.2s;
        }
        .log-btn:hover {
          background: #1769aa;
          color: #fff;
          transform: scale(1.03);
        }
        @media (max-width: 700px) {
          .exercise-card-panel {
            max-width: 98vw;
            padding: 1.2rem 0.5rem 1rem 0.5rem;
          }
        }
      `}</style>
    </div>
  );
};
export default Exercise;