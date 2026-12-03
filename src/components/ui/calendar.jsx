import { useMemo, useState } from "react";
import { cn } from "../../lib/utils";
import { Icon } from "./icon";

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

function Calendar({ value, onValueChange, minDate, maxDate, className }) {
  const initial = value ? new Date(`${value}T12:00:00`) : new Date();
  const [month, setMonth] = useState(new Date(initial.getFullYear(), initial.getMonth(), 1));
  const days = useMemo(() => {
    const start = new Date(month.getFullYear(), month.getMonth(), 1).getDay();
    const total = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
    return [...Array(start).fill(null), ...Array.from({ length: total }, (_, index) => index + 1)];
  }, [month]);
  const iso = (day) => `${month.getFullYear()}-${String(month.getMonth() + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  const disabled = (date) => (minDate && date < minDate) || (maxDate && date > maxDate);

  return (
    <div className={cn("ui-calendar", className)}>
      <div className="ui-calendar-header"><button type="button" className="ui-calendar-nav" aria-label="Previous month" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}><Icon name="chevronLeft" /></button><strong>{month.toLocaleDateString(undefined, { month: "long", year: "numeric" })}</strong><button type="button" className="ui-calendar-nav" aria-label="Next month" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}><Icon name="chevronRight" /></button></div>
      <div className="ui-calendar-grid ui-calendar-weekdays">{WEEKDAYS.map((day) => <span key={day}>{day}</span>)}</div>
      <div className="ui-calendar-grid">{days.map((day, index) => day ? <button key={iso(day)} type="button" className={cn("ui-calendar-day", { selected: value === iso(day), disabled: disabled(iso(day)) })} disabled={disabled(iso(day))} onClick={() => onValueChange?.(iso(day))}>{day}</button> : <span key={`empty-${index}`} />)}</div>
    </div>
  );
}

export { Calendar };
