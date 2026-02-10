import React,{useState} from "react";
import "./Weather.css";
import Feature from "./Feature";

const Weather = () => {
  const[city,setCity]=useState("");
  const[weatherData,setWeatherData]=useState(null);
  const getWeather =async()=>{
    if(!city)return;
    const apiKey="a24056d3f10061f84c52029c221197bd";
    const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;
  try{
    const response=await fetch (url);
    const data=await response.json();
    setWeatherData(data);
  }
  catch(error){
    console.error("error fetching weather info:",error);
  }
};
  
  return (
    <div className="weather-container">
       <div className="input-box">
         <input
         type="text" placeholder="Enter city..."
         value={city}
         onChange={(e)=>setCity(e.target.value)}/>
        <button onClick={getWeather}>Check Weather</button>
      </div>
      {weatherData && <Feature weatherData={weatherData} />}
    </div>
  );
};

export default Weather;