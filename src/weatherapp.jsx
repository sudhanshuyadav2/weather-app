import Searchbox from './searchbox';
import Infobox from './infobox';
import { useState } from 'react';

export default function Weatherapp(){
    let [weather,setweather]=useState({
    humidity:90,
    name:"siwan",
    temp:25.25,
    maxtemp:25.25,
    mintemp:25.25,
    windspeed:1.63,
    weather:"overcast clouds"
    })

let updateinfo=(newinfo)=>{
    setweather(newinfo)
}



return(
  <div>


  <Searchbox updateinfo={updateinfo}/>
  <Infobox info={weather}/>
  </div>
)
}