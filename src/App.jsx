import { useState } from "react";
import "./App.css";
import Badge from "./components/Badge/Badge";
import Banner from "./components/Banner/Banner";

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
      <section id="badge-container">
        <h1>{headerOne}</h1>
        <div className="square-badge">
          <Badge variant="square">Badge</Badge>
          {badgeColor.map((color) => (
            <Badge key={crypto.randomUUID()} variant="square" color={color}>
              Badge
            </Badge>
          ))}
        </div>
        <div className="pill-badge">
          <Badge variant="pill">Badge</Badge>
          {badgeColor.map((color) => (
            <Badge key={crypto.randomUUID()} variant="pill" color={color}>
              Badge
            </Badge>
          ))}
        </div>
      </section>
      <section id="banner-container">
        <h1>Banner Component</h1>
        <Banner type="success" title="Congratulations!">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid
          pariatur, ipsum similique veniam.
        </Banner>
        <Banner type="warning" title="Attention"></Banner>
        <Banner type="error" title="There is a problem with your application">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid
          pariatur, ipsum similique veniam.
        </Banner>
        <Banner type="neutral" title="Update available"></Banner>
      </section>
    </>
  );
}

export default App;
