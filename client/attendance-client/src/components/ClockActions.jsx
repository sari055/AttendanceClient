// Single circular button — Clock In or Clock Out
// Matches the original ShiftMark design exactly
import PropTypes from "prop-types";

/**
 * Single circular button — switches between Clock In and Clock Out.
 */
export default function ClockActions({ hasOpenShift, loading, onClockIn, onClockOut }) {
  return (
    <button
      className={`clock-btn ${hasOpenShift ? "clock-out" : "clock-in"}`}
      onClick={hasOpenShift ? onClockOut : onClockIn}
      disabled={loading}
    >
      {loading ? (
        <div className="btn-spinner" />
      ) : (
        <span className="btn-icon">{hasOpenShift ? "■" : "▶"}</span>
      )}
      <span className="btn-label">{hasOpenShift ? "יציאה" : "כניסה"}</span>
    </button>
  );
}

ClockActions.propTypes = {
  hasOpenShift: PropTypes.bool.isRequired,
  loading:      PropTypes.bool.isRequired,
  onClockIn:    PropTypes.func.isRequired,
  onClockOut:   PropTypes.func.isRequired,
};