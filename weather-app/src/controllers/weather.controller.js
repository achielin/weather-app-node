const {fetchWeatherByCity} = require('../services/weather.services')
const {addToHistory} = require('../services/history.services')
const {getCachedWeather,setCachedWeather}= require('../services/cache.services')
const AppError = require('../utils/AppError');

const getWeatherByCity = async(req ,res)=>{
    try{
        const city = req.params.city
        if (!city) {
            throw new AppError('City is required', 400);
            }

        const cachedWeather = getCachedWeather(city)
        if(cachedWeather){
            return res.status(200).json({
                success:true,
                source:'cache',
                data:cachedWeather
            })
        }
        const weather = await fetchWeatherByCity(city)

        setCachedWeather(city,weather)

        addToHistory(city)

        res.status(200).json({success:true,source:'api',data:weather})

    }catch(error){
        next(error)

    }
}

module.exports ={getWeatherByCity}