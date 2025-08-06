import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import CardActions from '@mui/material/CardActions';

import AcUnitIcon from '@mui/icons-material/AcUnit';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import WhatshotIcon from '@mui/icons-material/Whatshot';
import FlareIcon from '@mui/icons-material/Flare';
import "./infobox.css"

export default function Infobox({info}){

  let imageurl="https://images.unsplash.com/photo-1680352267694-a7fd4c33d4e1?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZHVzdHl8ZW58MHx8MHx8fDA%3D"
 let hot="https://images.unsplash.com/photo-1698068503260-343ac625380a?w=300&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzAyfHxzdW1tZXJ8ZW58MHx8MHx8fDA%3D"
 let cold="https://images.unsplash.com/photo-1457269449834-928af64c684d?w=300&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d2ludGVyfGVufDB8fDB8fHww"
let rain="https://plus.unsplash.com/premium_photo-1732358371485-f8f8dc6b4b68?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

    return(     
   <div className="info">
   <h2> weather info </h2>
   <div className="card">
    <Card sx={{ maxWidth: 345 }}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image={info.temp<15?cold
            :info.humidity>70?rain:info.temp>25?hot:imageurl}
          alt="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="span">
            {info.name} {info.temp<15?<AcUnitIcon/>
            :info.humidity>70?<ThunderstormIcon/>:info.temp>25?<WhatshotIcon/>:<FlareIcon/>}
          </Typography>
         
         <Typography variant="body2"  component="span"sx={{ color: 'text.secondary' }}>
           <div>Humidity={info.humidity}&deg;c</div>
            <div>Temperature={info.temp}&deg;c</div>
            <div>Min-temp{info.mintemp}&deg;c</div>
            <div>Max-temp{info.maxtemp}&deg;c</div>
            <div>Windspeed:{info.windspeed}kmp</div>
            <p>Weather can be described <i>{info.weather} </i>and 
            feels like {info.maxtemp} </p>
          </Typography>
        </CardContent>
      </CardActionArea>
      <CardActions>
       
      </CardActions>
    </Card>
    </div>
   </div>

 )

}