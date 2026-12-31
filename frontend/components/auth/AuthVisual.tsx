type AuthVisualProps = {
  mode: 'login' | 'register';
};

const week = [
  { day: 'Mon', plan: 58, actual: 74 },
  { day: 'Tue', plan: 48, actual: 68 },
  { day: 'Wed', plan: 67, actual: 82 },
  { day: 'Thu', plan: 45, actual: 61 },
  { day: 'Fri', plan: 57, actual: 78 },
];

export function AuthVisual({ mode }: AuthVisualProps) {
  const isRegister = mode === 'register';

  return (
    <aside className={`visual-panel ${mode}-visual`}>
      <span className="brand"><i />OverPace</span>
      {isRegister ? (
        <>
          <div className="visual-copy register-copy">
            <h2>Make time<br />for what matters.</h2>
            <p>Plan your day around the work that moves you forward, one focused block at a time.</p>
          </div>
          <div className="timeline-card" aria-label="Example of a planned workday">
            <strong>A day with room to focus</strong>
            <div className="timeline">
              <span className="time-block pale" />
              <span className="time-block hatch" />
              <span className="time-block medium" />
              <span className="time-block pale short" />
              <span className="time-block navy" />
              <span className="time-block hatch" />
              <span className="limit-mark"><i /></span>
            </div>
            <div className="timeline-labels">
              <span>9:00</span><span>11:00</span><span>13:00</span><span>15:00</span><span>17:00</span>
            </div>
            <p>Plan with focus. Keep space for the unexpected.</p>
          </div>
        </>
      ) : (
        <>
          <div className="visual-copy login-copy">
            <h2>Good plans make<br />better days.</h2>
            <p>OverPace helps you make a plan, stay in rhythm, and see how your week is taking shape.</p>
          </div>
          <div className="chart-card" aria-label="Planned and actual focus time through the week">
            <div className="chart-heading">
              <strong>Time, at a glance</strong>
              <span>THIS WEEK</span>
            </div>
            <div className="chart">
              {week.map(({ day, plan, actual }) => (
                <div className="chart-day" key={day}>
                  <div className="bar-pair">
                    <span className="bar planned" style={{ height: `${plan}%` }} />
                    <span className="bar actual" style={{ height: `${actual}%` }} />
                  </div>
                  <span className="day-label">{day}</span>
                </div>
              ))}
            </div>
            <div className="chart-legend">
              <span><i className="legend-plan" /> Planned</span>
              <span><i className="legend-actual" /> Focused</span>
              <span><i className="legend-limit" /> Daily target</span>
            </div>
          </div>
        </>
      )}
    </aside>
  );
}
