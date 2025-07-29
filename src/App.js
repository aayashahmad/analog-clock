import "./App.css";
import { useEffect, useRef ,useState} from "react";
// import LetterGlitch from "./components/letterglitch";
// import LetterGlitch from './LetterGlitch';

function App() {
  const hourRef = useRef(null);
  const minuteRef = useRef(null);
  const secondRef = useRef(null);
  const [time, setTime] = useState({ hours: 0, minutes: 0,seconds:0,})

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const seconds = now.getSeconds();
      const minutes = now.getMinutes();
    const hours = now.getHours() % 12;

      const secDeg = seconds * 6;
      const minDeg = minutes * 6 + seconds * 0.1 - 180;
          const hourDeg = hours * 30 + minutes * 0.5 - 180;
      console.log("time", hours, minutes, seconds); //correct time


      if (hourRef.current)
        hourRef.current.style.transform = `translate(-100%)  rotate(${hourDeg}deg)`;
      if (minuteRef.current)
        minuteRef.current.style.transform = `translate(-100%)  rotate(${minDeg}deg)`;
      if (secondRef.current)
        secondRef.current.style.transform = `translate(-100%)  rotate(${secDeg}deg)`;
      console.log("jjj",hourRef, minuteRef, secondRef);
setTime({ hours, minutes, seconds });
    };

    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="App">
      {/* <LetterGlitch
  glitchSpeed={50}
  centerVignette={true}
  outerVignette={false}
  smooth={true}
/> */}
      <h2>Analog Clock</h2>
      <div className="clock-container">
        <div className="clock-circle">
          <div className="clock-inner">
            <span className="twelve">12</span>
            <span className="one">1</span>
            <span className="two">2</span>
            <span className="three">3</span>
            <span className="four">4</span>
            <span className="five">5</span>
            <span className="six">6</span>
            <span className="seven">7</span>
            <span className="eight">8</span>
            <span className="nine">9</span>
            <span className="ten">10</span>
            <span className="eleven">11</span>
            
            <span className="digital">{`${time.hours }:${time.minutes }:${time.seconds}`}</span>
            <div>
              <div className="hour hand" ref={hourRef}></div>
              <div className="min hand" ref={minuteRef}></div>
              <div className="sec hand" ref={secondRef}></div>
              <div className="hand center"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
