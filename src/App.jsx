import { useState, useRef, useEffect } from "react"
import axios from "axios"
import "./App.css"
import WeatherInfo from "./components/WeatherInfo/WeatherInfo"
import Rain from "./components/WeatherBackground/Rain/Rain"
import Snow from "./components/WeatherBackground/Snow/Snow"
import Clouds from "./components/WeatherBackground/Clouds/Clouds"
import Clear from "./components/WeatherBackground/Clear/Clear"

import InformationsOfForecast5Days from "./components/Forecast5Days/Forecast5Days"
import DailyWeatherCarousel from "./components/ForecastInfo/dailyWeather"

function App() {

  const [wtr, setWtr] = useState(null)
  const [forecast5Days, setForecast5Days] = useState(null)
  const [loading, setLoading] = useState(false)

  const inputRef = useRef()

  const apiKey = import.meta.env.VITE_OPENWEATHER_KEY

  // detectar clima pela localização
  useEffect(() => {

    navigator.geolocation.getCurrentPosition(async (position) => {
      console.log("pegou localização")
      console.log(apiKey)

      const lat = position.coords.latitude
      const lon = position.coords.longitude

      const urlWeather = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric&lang=pt_br`
      const responseWeather = await axios.get(urlWeather)
      setWtr(responseWeather.data)

      const urlForecast = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric&lang=pt_br`
      const responseForecast = await axios.get(urlForecast)
      setForecast5Days(responseForecast.data)

    })

  }, [])

  // escolher background
  function renderWeatherBackground() {

    if (!wtr) return null

    const weatherType = wtr.weather[0].main

    if (weatherType === "Clear") return <Clear wtr={wtr} />
    if (weatherType === "Clouds") return <Clouds wtr={wtr} />
    if (weatherType === "Rain") return <Rain />
    if (weatherType === "Snow") return <Snow />

    return null
  }

  // buscar cidade
  async function searchCity() {

    const cityName = inputRef.current.value

    if (!cityName) return

    try {

      setLoading(true)

      const urlWeather = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric&lang=pt_br`
      const responseWeather = await axios.get(urlWeather)
      setWtr(responseWeather.data)

      const urlForecast = `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&appid=${apiKey}&units=metric&lang=pt_br`
      const responseForecast = await axios.get(urlForecast)
      setForecast5Days(responseForecast.data)

    } catch (error) {

      alert("Cidade não encontrada")

    } finally {

      setLoading(false)

    }
  }

  return (
    <>
      <div className="bodyDiv">

        {renderWeatherBackground()}
        <div className="header">
          <p className="ttl">Pesquise a cidade que deseja saber o clima</p>
        </div>
        
        <div className="inputSection">
          <input
            className="inputCity"
            ref={inputRef}
            type="text"
            placeholder="Digite o nome da cidade"
            onKeyDown={(e) => {
              if (e.key === "Enter") searchCity()
            }}
          />

          <button
            className="searchButton"
            onClick={searchCity}
            viewBox="0 0 24 24"
          >
            <svg className='svgSearch' width="33px" height="33px" viewBox="0 0 24.00 24.00" fill="none" xmlns="http://www.w3.org/2000/svg" transform="matrix(1, 0, 0, 1, 0, 0)"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"
              stroke="currentColor" stroke-width="1.44"></g><g id="SVGRepo_iconCarrier"> <path d="M15.7955 15.8111L21 21M18 10.5C18 14.6421 14.6421 18 10.5 18C6.35786 18 3 14.6421 3 10.5C3 6.35786 6.35786 3 10.5 3C14.6421 3 18 6.35786 18 10.5Z"
                stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
          </button>

        </div>

        {loading && (
          <div className="loading">
            <div class="loader"></div>
            Buscando clima...
          </div>
        )}

        <div className="infomationWeather">
          {wtr && <WeatherInfo wtr={wtr} />}
        </div>

        <div className="dailyWeather">
          {forecast5Days && (
            <DailyWeatherCarousel forecast={forecast5Days} />
          )}
        </div>

        <div className="sectionForecast">
          {forecast5Days && (
            <InformationsOfForecast5Days forecast5Days={forecast5Days} />
          )}
        </div>


        <footer class="credits">
          <p>
            Criado por &copy; Guilherme Afonso -
            <a href="URL_DO_SEU_REPOSITORIO" target="_blank" rel="noopener noreferrer">
              Link do repositório no GitHub
            </a>
          </p>
        </footer>
      </div>
    </>
  )
}

export default App