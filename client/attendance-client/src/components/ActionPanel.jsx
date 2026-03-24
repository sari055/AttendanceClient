import PropTypes from "prop-types";
import ClockActions from "./ClockActions";
import { formatDate } from "../utils/dateUtil";
const LAST_ACTION_MAP = {
  "Clocked In":  "כניסה",
  "Clocked Out": "יציאה",
};


/**
 * Right-column action card:
 * employee name · status indicator · clock button · shift info bar
 */
export default function ActionPanel({
  employee,
  status,
  loading,
  onClockIn,
  onClockOut,
}) {
  const hasOpenShift = status?.hasOpenShift ?? false;
  const clockInTime  = formatDate(status?.currentClockInZurich);
  const lastAction   = LAST_ACTION_MAP[status?.lastAction] || status?.lastAction || "—";

  return (
    <div className="action-panel">

      {/* Employee name */}
      <div className="action-employee">
        <div className="sel-label">עובד נבחר</div>
        <div className="sel-name">{employee.fullName}</div>
        <div className="sel-id">#{employee.employeeNumber}</div>
      </div>

      {/* Status indicator */}
      <div className="status-indicator">
        <div className={`status-dot ${hasOpenShift ? "in" : "out"}`} />
        <div className="status-text">
          {hasOpenShift ? "במשמרת" : "לא במשמרת"}
        </div>
      </div>

      {/* Clock button */}
      <ClockActions
        hasOpenShift={hasOpenShift}
        loading={loading}
        onClockIn={onClockIn}
        onClockOut={onClockOut}
      />

      {/* Shift info bar */}
      <div className="shift-info">
        <div className="shift-cell">
          <div className="shift-cell-label">כניסה</div>
          <div className="shift-cell-value">
            {hasOpenShift ? clockInTime : "--:--"}          </div>
        </div>
        <div className="shift-cell">
          <div className="shift-cell-label">פעולה אחרונה</div>
          <div className="shift-cell-value accent">{lastAction}</div>
        </div>
      </div>

    </div>
  );
}

ActionPanel.propTypes = {
  employee:   PropTypes.shape({
    fullName:       PropTypes.string.isRequired,
    employeeNumber: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  }).isRequired,
  status:     PropTypes.object,
  loading:    PropTypes.bool.isRequired,
  onClockIn:  PropTypes.func.isRequired,
  onClockOut: PropTypes.func.isRequired,
};