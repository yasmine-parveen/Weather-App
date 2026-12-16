const apiKey="35cbe7b8cdf26b01894616f16c9fb38a"
const apiUrl="https://api.openweathermap.org/data/2.5/weather?&units=metric&q="

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon= document.querySelector(".weather-icon");


async function checkWeather(city) {
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
        var data = await response.json();

    if(response.status==404){
      document.querySelector(".error").style.display ="block";
      document.querySelector(".weather").style.display ="none";

    }else{
      document.querySelector(".city").innerHTML = data.name;
     document.querySelector(".temp").innerHTML= Math.round(data.main.temp)+"°C";
      document.querySelector(".humidity").innerHTML=data.main.humidity+"%";
       document.querySelector(".wind").innerHTML=data.wind.speed + "km/h";
        console.log(data.weather[0].main);
       if(data.weather[0].main=="Clouds"){
        weatherIcon.src = "clouds.png";
     }else if (data.weather[0].main=="Clear"){
        weatherIcon.src="clear.png";
      }else if (data.weather[0].main=="Drizzle"){
        weatherIcon.src="drizzle.png";
      }else if (data.weather[0].main=="Mist"){
        weatherIcon.src="mist.png";
      }else if (data.weather[0].main=="Snow"){
        weatherIcon.src="snow.png";
      }else if (data.weather[0].main=="Haze"){
        weatherIcon.src="mist.png";
      }else if (data.weather[0].main=="Rain"){
        weatherIcon.src="rain.png";
      }
      
      document.querySelector(".weather").style.display = "block";
      document.querySelector(".error").style.display = "none";
    }
    

   
}
searchBtn.addEventListener("click",()=>{
   checkWeather(searchBox.value);
})