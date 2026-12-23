import { useEffect, useState } from "react";

function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const [status, setStatus] = useState("INITIALIZING SYSTEM...");

  useEffect(() => {
    const stages = [
      {
        target: 45,
        duration: 700,
        status: "INITIALIZING SYSTEM...",
      },
      {
        target: 75,
        duration: 900,
        status: "LOADING SKILLS & PROJECTS...",
      },
      {
        target: 100,
        duration: 700,
        status: "FINALIZING PROFILE...",
      },
    ];

    let currentStage = 0;
    let interval;
    let timeout;

    const startStage = () => {
      if (currentStage >= stages.length) {
        setStatus("READY.");

        timeout = setTimeout(() => {
          setIsExiting(true);
        }, 600);

        return;
      }

      const stage = stages[currentStage];

      setStatus(stage.status);

      const startProgress =
        currentStage === 0
          ? 0
          : stages[currentStage - 1].target;

      const progressDifference =
        stage.target - startProgress;

      const intervalTime = 20;
      const steps = stage.duration / intervalTime;
      const increment = progressDifference / steps;

      interval = setInterval(() => {
        setProgress((previousProgress) => {
          const nextProgress = previousProgress + increment;

          if (nextProgress >= stage.target) {
            clearInterval(interval);

            currentStage += 1;

            timeout = setTimeout(startStage, 150);

            return stage.target;
          }

          return nextProgress;
        });
      }, intervalTime);
    };

    startStage();

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, []);

  const handleAnimationEnd = (event) => {
    if (
      isExiting &&
      event.animationName === "loaderExit"
    ) {
      onComplete();
    }
  };

  return (
    <div
      className={`loader ${
        isExiting ? "loader-exit" : ""
      }`}
      onAnimationEnd={handleAnimationEnd}
    >
      <div className="loader-content">
        <h1 className="loader-logo">
          KUSHAGRA.<span>EXE</span>
        </h1>

        <div className="loader-bar">
          <div
            className="loader-progress"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="loader-text">
          Loading... {Math.floor(progress)}%
        </p>

        <p className="loader-subtext">
          {status}
        </p>
      </div>
    </div>
  );
}

export default Loader;