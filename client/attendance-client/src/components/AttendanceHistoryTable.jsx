import PropTypes from "prop-types";
import { formatDate } from "../utils/dateUtil";

/**
 * Formats ISO date string to readable format: 22/03/2026 00:18
 */


/**
 * Table of attendance records for the selected employee.
 */
export default function AttendanceHistoryTable({ history }) {
  return (
    <div className="panel history-wrap">
      <div className="panel-label">היסטוריית נוכחות</div>

      {history.length === 0 ? (
        <div className="empty-table">לא נמצאו רשומות</div>
      ) : (
        <table className="history-table">
          <thead>
            <tr>
              <th>#</th>
              <th>כניסה (ציריך)</th>
              <th>יציאה (ציריך)</th>
              <th>סטטוס</th>
            </tr>
          </thead>
          <tbody>
            {history.map((item) => (
              <tr key={item.id}>
                <td className="td-id">{item.id}</td>
                <td>{formatDate(item.clockInZurich)}</td>
                <td>{formatDate(item.clockOutZurich)}</td>
                <td>
                  <span className={`shift-status-badge ${item.status === "Open" ? "open" : "closed"}`}>
                    {item.status === "Open" ? "● פעיל" : "✓ משמרת סגורה"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

AttendanceHistoryTable.propTypes = {
  history: PropTypes.arrayOf(
    PropTypes.shape({
      id:             PropTypes.number.isRequired,
      clockInZurich:  PropTypes.string,
      clockOutZurich: PropTypes.string,
      status:         PropTypes.string,
    })
  ).isRequired,
};