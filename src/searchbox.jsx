import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import"./searchbox.css"
import { useState } from 'react';



export default function Searchbox({updateinfo}){
     let [city,setcity]=useState("");
     let [err,seterr]=useState("")
    const api_url="https://api.openweathermap.org/data/2.5/weather";
    const api_key="a63f7806f8e5df4715e05c9b2208f74f"




    let getweather = async () => {
  let res = await fetch(`${api_url}?q=${city}&appid=${api_key}&units=metric`);
  let jshonres = await res.json();
  console.log(jshonres);

  if (jshonres.cod === "404") {
    seterr(jshonres.message);  // e.g. "city not found"
    return null;
  }
  seterr(""); // clear previous errors
  let weatherdata = {
    
    name: jshonres.name,
    humidity:jshonres.main.humidity,
    temp: jshonres.main.temp,
    maxtemp: jshonres.main.temp_max,
    mintemp: jshonres.main.temp_min,
    windspeed: jshonres.wind.speed,
    weather: jshonres.weather[0].description
  };

  return weatherdata;
};




let searchand =(event)=>{
    setcity(event.target.value)
}

let hamdlesubmit= async(event)=>{
event.preventDefault();
// console.log(city)
let newinfo = await getweather();
if (newinfo) {
    updateinfo(newinfo);
  }
}

return(
    <div className='searchbox'>
        <h2> Weather reports</h2>
        <form onSubmit={hamdlesubmit} >
    <TextField id="city" label="Enter city"   variant="outlined" type='text' onChange={searchand} required    style={{ backgroundColor: 'white' }}

/>
    <br /> <br />
     <Button  variant="contained" color="success" type="submit" > search</Button>
     </form>
     {err && <p style={{ color: "red", marginTop: "10px" }}>{err}</p>}
    </div> 
)

}