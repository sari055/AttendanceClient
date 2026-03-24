import { useEffect, useState } from "react";

const ZURICH_TZ = "Europe/Zurich";

const DAYS_HE   = ["ראשון","שני","שלישי","רביעי","חמישי","שישי","שבת"];
const MONTHS_HE = ["ינואר","פברואר","מרץ","אפריל","מאי","יוני","יולי","אוגוסט","ספטמבר","אוקטובר","נובמבר","דצמבר"];

export function useZurichClock() {
  const [clock, setClock] = useState({ hm: "--:--", ss: "--", date: "" });

  useEffect(() => {
    function tick() {
      const now = new Date();

      const full = now.toLocaleTimeString("en-GB", {
        timeZone: ZURICH_TZ,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });

      const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: ZURICH_TZ,
        weekday: "long",
        day: "numeric",
        month: "numeric",
        year: "numeric",
      }).formatToParts(now);

      const get = (type) => parts.find((p) => p.type === type)?.value;

      const weekday   = get("weekday");
      const day       = parseInt(get("day"), 10);
      const month     = parseInt(get("month"), 10) - 1;
      const year      = get("year");

      const WEEKDAY_MAP = {
        Monday: 1, Tuesday: 2, Wednesday: 3,
        Thursday: 4, Friday: 5, Saturday: 6, Sunday: 0,
      };

      const date = `${DAYS_HE[WEEKDAY_MAP[weekday]]}, ${day} ב${MONTHS_HE[month]} ${year}`;

      setClock({ hm: full.slice(0, 5), ss: full.slice(6), date });
    }

    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return clock;
}