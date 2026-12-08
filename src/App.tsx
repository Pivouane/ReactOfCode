import nightBackground from "./assets/livingroom/night.jpg";
import "./App.css";
import Calendar from "./components/Calendar.tsx";
import BottomSlider from "./components/ui/BottomSlider.tsx";
import { YEARS } from "./years/index.ts";
import { useState } from "react";

function App() {
  const [date, _] = useState(() => new Date());
  const [year, setYear] = useState(date.getFullYear());

  const years = Object.keys(YEARS).map((y) => <p key={"years-" + y}>{y}</p>);

  return (
    <div
      className="calendarMenu"
      style={{
        backgroundImage: `url(${nightBackground})`,
      }}
    >
      <Calendar endDate={12} year={year} />
      <BottomSlider
        items={years}
        defaultIndex={years.length - 1}
        loop
        onChange={(e) => setYear(Number(Object.keys(YEARS)[e.newIndex]))}
      />
    </div>
  );
}

export default App;
