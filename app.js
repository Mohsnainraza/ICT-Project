const apikey = "api key";
const url = `URL`;

// Get Element 

const search = document.querySelector('.search input');
const btn = document.querySelector('.search button');
const weatherIcon = document.querySelector(".weather-icon")

// Funtion that gaive information through Api

async  function getweather(city) {

    const response = await fetch(url + city + `&appid=${apikey}`);
    const data = await response.json();
    console.log( "data",data);
    
    document.querySelector('.city').innerHTML = data.name;
    document.querySelector('.temp').innerHTML = Math.round(data.main.temp) + "°C";
    document.querySelector('.humidity').innerHTML = data.main.humidity + "%";
    document.querySelector('.wind').innerHTML = data.wind.speed + "km/h";

       
    if(data.weather[0].main == "Clouds"){
        weatherIcon.src = "images/clouds.png";
    }
    else if(data.weather[0].main == "Clear"){
        weatherIcon.src = "images/clear.png";
    }
    else if(data.weather[0].main == "Rain"){
        weatherIcon.src = "images/rain.png";
    }
    else if(data.weather[0].main == "Drizzle"){
        weatherIcon.src = "images/drizzle.png";
    }
    else if(data.weather[0].main == "Mist" || "Haze"){
        weatherIcon.src = "images/mist.png";
    }
    else if(data.weather[0].main == "Snow"){
        weatherIcon.src = "images/snow.png";
    }
   
}
    btn.addEventListener('click', ()=>{
        getweather(search.value)
    })

   search.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            getweather(search.value);
        }   
    })




   