import React from "react";
import "./style.css";
import Header from "./components/Header"
import Feature from "./components/Feature"
import Weather from "./components/Weather"
export default function App() {
  return (
    <div>
     <Header/>
     <Weather/>
     <Feature/>
    </div>
  );
}
