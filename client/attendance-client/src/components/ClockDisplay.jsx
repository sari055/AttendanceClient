import PropTypes from "prop-types";

/**
 * Large clock display showing live Zurich time.
 */
export default function ClockDisplay({ hm, ss, date }) {
  return (
    <div className="clock-display">
      <div className="clock-time">
        <span>{hm}</span>
        <span className="seconds">:{ss}</span>
      </div>
      <div className="clock-date">{date}</div>
      <div className="clock-tz">אירופה / ציריך</div>
      <div className="api-status">
        <span className="dot" />
        <span>TIMEAPI.IO</span>
      </div>
    </div>
  );
}

ClockDisplay.propTypes = {
  hm:   PropTypes.string.isRequired,
  ss:   PropTypes.string.isRequired,
  date: PropTypes.string.isRequired,
};