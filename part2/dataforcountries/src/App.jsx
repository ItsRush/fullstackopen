import { useEffect, useState } from 'react'
import countriesServices from './services/countriesServices'
import weatherServices from './services/weatherServices'


const Weather = ({ weather }) => {
  if (!weather) return null
  return (
    <div>
      <img src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`} alt={weather.weather[0].main} />
      <p>Wind {weather.wind.speed} m/s</p>
    </div>
  )
}

const Country = ({country, setWeather, weather}) => {
  const [lat,lon] = country.capitalInfo.latlng


  useEffect(() => {
    weatherServices
    .getAll(lat,lon)
    .then(initialWeather => {
      setWeather(initialWeather)
    })
  },[lat,lon])

  return (
    <div>
      <h1>{country.name.common}</h1>
      <p>Capital {country.capital[0]}</p>
      <p>Area {country.area}</p>

      <h2>Languages</h2>
      <ul>
        {Object.values(country.languages).map(lang => (
          <li key={lang}>{lang}</li>
        ))}
      </ul>

      <img  src={country.flags.png} alt={country.flags.alt} />

      <div>
        <Weather weather={weather} />
      </div>
     </div>
  )
}

const CountryList = ({countries,handleCountry,search,selected,setWeather,weather}) => {
  if(search === '') return []

  const filteredCountries = countries.filter(country => country.name.common.trim().toLowerCase().includes(search.trim().toLowerCase()))


  if(selected || filteredCountries.length === 1)
  {
    const country = selected || filteredCountries[0]
    return (
      <Country country={country}  setWeather={setWeather} weather={weather}/>
    )
  }
  else if(filteredCountries.length > 10)
  {
    return <p>Too many matches, specify another filter</p>
  }
  else
  {
    return (
      <div>
      {
        filteredCountries.map(country => (
          <p key={country.cca2}>{country.name.common} <button onClick={() => handleCountry(country)}>Show</button></p>
        ))
      }
      </div>
    )
  }

}
const App = () => {

  const [countries,SetCountries] = useState([])
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)
  const [weather, setWeather] = useState(null)

  useEffect(() => {
    countriesServices
    .getAll()
    .then(initialCountries => {
      SetCountries(initialCountries)
    })
  }, [])

  const handleSearch = (event) => {
    setSearch(event.target.value)
    setSelected(null)
  }

  const handleCountry = (country) => {
    setSelected(country)
  }

  return(
    <div> 
    <p>find countries <input value={search} onChange={handleSearch}/></p>
    <CountryList countries={countries} handleCountry={handleCountry} search={search} selected={selected} setWeather={setWeather} weather={weather}/>
    </div>
    
  )
}

export default App