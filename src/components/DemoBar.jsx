export default function DemoBar({ caption, stepNum, stepCount, onStop }) {
  return (
    <div className="demo-bar">
      <span className="demo-bar__dot" />
      <span className="demo-bar__caption">{caption}</span>
      <button type="button" className="demo-bar__stop" onClick={onStop}>
        ■ Stop ({stepNum}/{stepCount})
      </button>
    </div>
  );
}
