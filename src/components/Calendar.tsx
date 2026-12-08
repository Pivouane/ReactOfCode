import mulberry32 from "../utils/random";
import { YEARS } from "../years";
import "./Calendar.css";

type CalendarProps = {
  endDate: number;
  year: number;
};

function Calendar({ year }: CalendarProps) {
  const { endDate, challenges } = YEARS[year];

  const random = mulberry32(year);

  const days = Array.from({ length: 24 }, (_, i) => i + 1)
    .map((day) => ({ day, sort: random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ day }) => {
      const key = "calendar-" + day;

      if (day > endDate) {
        return <div key={key}></div>;
      }

      if (challenges[day]) {
        return (
          <a key={key} className="open" href={`${year}/${day}`}>
            <p>{day}</p>
          </a>
        );
      }

      return (
        <div key={key} className="closed">
          <p>{day}</p>
        </div>
      );
    });

  return <div className="calendarGrid">{days}</div>;
}

export default Calendar;
