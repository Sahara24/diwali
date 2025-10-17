import { useState, useEffect } from "react";
import "./App.css";
import { useNavigate } from "react-router-dom";

function App() {
  const navigate = useNavigate();
  const [sparkles, setSparkles] = useState([]);

  useEffect(() => {
    const createSparkle = () => {
      const sparkle = {
        id: Date.now() + Math.random(),
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: Math.random() * 4 + 2,
        duration: Math.random() * 2 + 1,
      };
      setSparkles(prev => [...prev, sparkle]);

      setTimeout(() => {
        setSparkles(prev => prev.filter(s => s.id !== sparkle.id));
      }, sparkle.duration * 1000);
    };

    const interval = setInterval(createSparkle, 200);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="diwali-container">
      {/* Background layer animations */}
      <div className="bg-layer">
        {sparkles.map(sparkle => (
          <div
            key={sparkle.id}
            className="sparkle"
            style={{
              left: sparkle.x,
              top: sparkle.y,
              width: sparkle.size,
              height: sparkle.size,
              animationDuration: `${sparkle.duration}s`,
            }}
          />
        ))}

        {/* Fireworks in background */}
        <div className="fireworks">
          <div className="firework firework-1"></div>
          <div className="firework firework-2"></div>
          <div className="firework firework-3"></div>
        </div>
      </div>

      {/* Foreground content */}
      <div className="diwali-content">
        {/* Lanterns */}
        <div className="lanterns">
          <div className="lantern">
            <div className="lantern-top"></div>
            <div className="lantern-body"></div>
            <div className="lantern-tail"></div>
          </div>
          <div className="lantern lantern-right">
            <div className="lantern-top"></div>
            <div className="lantern-body"></div>
            <div className="lantern-tail"></div>
          </div>
        </div>

        <div className="diya-container">
          <div className="diya">
            <div className="flame"></div>
            <div className="diya-base"></div>
          </div>
        </div>

        <h1 className="diwali-title">
          <span className="title-line">Happy</span>
          <span className="title-line">Diwali</span>
        </h1>

        <p className="diwali-subtitle">
          May the festival of lights bring joy, prosperity, and happiness to you
          and your family
        </p>

        {/* CTA: Diwali quiz */}
        <div className="cta">
          <p className="cta-text">
            Ready for some fun? Take a quick Diwali quiz and stand a chance to
            win a delightful festive gift!
          </p>
          <button
            className="cta-button"
            type="button"
            onClick={() => navigate("/details")}
          >
            Start Quiz
          </button>
        </div>

        <div className="rangoli-pattern">
          <div className="rangoli-circle"></div>
          <div className="rangoli-circle"></div>
          <div className="rangoli-circle"></div>
        </div>
      </div>
    </div>
  );
}

export default App;
