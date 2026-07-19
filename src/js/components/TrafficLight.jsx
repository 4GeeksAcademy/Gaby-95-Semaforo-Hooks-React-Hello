import React, { useState } from "react";

const TrafficLight = () => {
  const [colorActive, setColorActive] = useState("red");

  return (
    <div className="container">

      {/* Poste del semáforo */}
      <div className="post"></div>

      {/* Cuerpo del semáforo */}
      <div className="traffic-light">

        <div
          className={`light bg-danger ${
            colorActive === "red" ? "selected" : ""
          }`}
          onClick={() => setColorActive("red")}
        ></div>

        <div
          className={`light bg-warning ${
            colorActive === "yellow" ? "selected" : ""
          }`}
          onClick={() => setColorActive("yellow")}
        ></div>

        <div
          className={`light bg-success ${
            colorActive === "green" ? "selected" : ""
          }`}
          onClick={() => setColorActive("green")}
        ></div>

      </div>

    </div>
  );
};

export default TrafficLight;