import PropTypes from "prop-types";
import { formatDate } from "../utils/dateUtil";

const LAST_ACTION_MAP = {
  "Clocked In":  "כניסה",
  "Clocked Out": "יציאה",
};



/**
 * Displays employee attendance status details.
 */
export default function AttendanceStatusCard({ status }) {
  if (!status) return null;

  const lastAction = LAST_ACTION_MAP[status.lastAction] || status.lastAction || "—";

  return (
    <div className="panel">
      <div className="panel-label">סטטוס</div>
      <div className="status-rows">
        <StatusRow label="עובד"              value={status.employeeName} />
        <StatusRow label="כניסה נוכחית"     value={formatDate(status.currentClockInZurich)} />
        <StatusRow label="פעולה אחרונה"     value={lastAction} />
        <StatusRow label="זמן פעולה אחרונה" value={formatDate(status.lastActionTimeZurich)} />
      </div>
    </div>
  );
}

AttendanceStatusCard.propTypes = {
  status: PropTypes.shape({
    employeeName:          PropTypes.string,
    currentClockInZurich:  PropTypes.string,
    lastAction:            PropTypes.string,
    lastActionTimeZurich:  PropTypes.string,
  }),
};

// ── Sub-component ──────────────────────────────────────────
function StatusRow({ label, value }) {
  return (
    <div className="status-row">
      <span className="status-row-label">{label}</span>
      <span className="status-row-value">{value}</span>
    </div>
  );
}

StatusRow.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.string,
};