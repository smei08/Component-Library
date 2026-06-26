import { useState } from "react";
import "./App.css";
import Badge from "./components/Badge/Badge";

function App() {
  const badgeColor = [
    "red",
    "yellow",
    "green",
    "blue",
    "indigo",
    "purple",
    "pink",
  ];
  const headerOne = "Bagde Component".split("").map((letter, index) => (
    <span key={index} style={{ color: badgeColor[index % badgeColor.length] }}>
      {letter}
    </span>
  ));

  return (
    <>
      <sectoin id="badge-container">
        <h1>{headerOne}</h1>
        <div className="square-badge">
          <Badge variant="square">Badge</Badge>
          {badgeColor.map((color) => (
            <Badge variant="square" color={color}>
              Badge
            </Badge>
          ))}
        </div>
        <div className="pill-badge">
          <Badge variant="pill">Badge</Badge>
          {badgeColor.map((color) => (
            <Badge variant="pill" color={color}>
              Badge
            </Badge>
          ))}
        </div>
      </sectoin>
    </>
  );
}

export default App;
