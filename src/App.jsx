import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";

import { Message } from "./components/Message";
import { Greeting } from "./components/Greeting";
import { Button } from "./components/Button";

function clickHandler() {
  console.log("hello!");
}

function App() {
  return (
    <>
      <Greeting name="Користувач" />
      <Message text="useless" />
      <Button onClick={clickHandler()} />
    </>
  );
}

export default App;
