import './dailyWeather.css'

function DailyWeatherCarousel({ forecast }) {

  if (!forecast || !forecast.list) {
    return null
  }

  const now = new Date()

  // pega apenas previsões futuras
  const futureForecast = forecast.list.filter(item => {
    const forecastDate = new Date(item.dt * 1000)
    return forecastDate >= now
  })

  // pega os próximos 9 horários
  const nextForecast = futureForecast.slice(0, 9)

  function convertHour(item) {
    return new Date(item.dt * 1000)
      .toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit'
      })
  }

  return (
    <div className="carousel-container">

      {nextForecast.map(item => (
        <div key={item.dt} className="carousel-item">

          <p>{convertHour(item)}</p>

          <img
            src={`https://openweathermap.org/img/wn/${item.weather?.[0]?.icon}@2x.png`}
            alt="icone clima"
          />

          <p>{Math.round(item.main.temp)}°</p>

          <p>{item.weather?.[0]?.description}</p>

        </div>
      ))}

    </div>
  )
}

export default DailyWeatherCarousel