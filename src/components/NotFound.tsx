import nightBackground from "../assets/livingroom/night.jpg";
import "../App.css";

function NotFound() {
  return (
    <div
      className="calendarMenu"
      style={{
        backgroundImage: `url(${nightBackground})`,
      }}
    >
      <h1>404</h1>
      <h2>The page or challenge you're trying to reach was not found, sorry.</h2>
    </div>
  );
}

export default NotFound;
