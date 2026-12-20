import axios from 'axios'

const VITE_API_KEY = import.meta.env.VITE_SOME_KEY
console.log('API key:', import.meta.env.VITE_SOME_KEY)

const getAll = (lat,lon) => {
    const request = axios.get(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${VITE_API_KEY}`)
    return request.then(response => response.data)
}

export default {getAll}