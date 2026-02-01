const axios = require('axios')
const fetchWeatherByCity = async (city)=>{
    const apiKey = process.env.WEATHER_API_KEY
    const url =`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`

    console.log(url)

    const response = await axios.get(url)

    return{
        city:response.data.name,
        temperature:response.data.main.humidity,
        description:response.data.weather[0].description
    }
}

module.exports = {fetchWeatherByCity}