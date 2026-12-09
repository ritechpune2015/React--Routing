import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import { NavBarComponent } from "./components/navbar";
function App() {
  return (
    <>
      <h2> Main Page </h2>
      <hr />
      <NavBarComponent />
      <hr />
    </>
  );
}

export default App;
