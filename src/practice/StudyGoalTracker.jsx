
import { useState } from "react";

function StudyGoalTracker() {
  const [goal, setGoal] = useState(4);
  const [sessions, setSessions] = useState(0);

  // Calculated value (separate state nahi banayi)
  const progress = Math.min(100, (sessions / goal) * 100);

  function addSession() {
    if (sessions < goal) {
      setSessions(sessions + 1);
    }
  }

  function removeSession() {
    if (sessions > 0) {
      setSessions(sessions - 1);
    }
  }

  function resetTracker() {
    setSessions(0);
  }

  return (
    <div className="study-tracker">
      <h1>📚 My Study Goal Tracker</h1>
      <p>Track your daily study progress!</p>

      <h2>Daily Study Goal</h2>

      <button onClick={() => setGoal(2)}>2 Sessions</button>
      <button onClick={() => setGoal(4)}>4 Sessions</button>
      <button onClick={() => setGoal(6)}>6 Sessions</button>

      <h2>Completed Sessions: {sessions}</h2>
      <h3>Target: {goal} Sessions</h3>

      <div className="bar">
        <div
          className="fill"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      <p>{progress.toFixed(0)}% Completed</p>

      <button onClick={addSession}>+ Add Session</button>
      <button onClick={removeSession}>- Remove Session</button>
      <button onClick={resetTracker}>Reset</button>

      {sessions === 0 && (
        <p>Start studying! Your progress will appear here.</p>
      )}

      {sessions >= goal && (
  <h2>🎉 Congratulations! Daily Goal Completed!</h2>
)}

      {sessions > 0 && sessions < goal && (
        <p>Keep going! You can achieve your goal.</p>
      )}
    </div>
  );
}

export default StudyGoalTracker;
