import './Forecast5Days.css'


function InformationsOfForecast5Days({ forecast5Days }) {
    

    let dayForecast = {}

    for (let forecast of forecast5Days.list) {
        const date = new Date(forecast.dt * 1000).toLocaleDateString()

        if (!dayForecast[date]) {
            dayForecast[date] = forecast

        }
    }

    const next5Days = Object.values(dayForecast).slice(1, 6)

    function convertDate(date) {
        const newDate = new Date(date.dt * 1000).toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit' })
        return newDate
    }
    return (
        <>
            <div className="conteiner-forecast-5days">

                <div className="forecast-list">
                    {next5Days.map(forecast => (
                        <div key={forecast.dt} className="weather-iten">
                            <p className='infTxt'>{convertDate(forecast)}</p>
                            <img src={`https://openweathermap.org/img/wn/${forecast.weather?.[0]?.icon}.png`} alt="Ícone do clima" />
                            <p className='infMinMax'>Máx.: {Math.round(forecast.main?.temp_max)}° / Min.: {Math.round(forecast.main?.temp_min)}°</p>
                            <p className='infTxt'>{forecast.weather[0].description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}
export default InformationsOfForecast5Days