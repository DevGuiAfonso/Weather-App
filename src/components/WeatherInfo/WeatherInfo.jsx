

import './Weatherinfo.css'

function WeatherInfo({ wtr }) {
    if (!wtr || !wtr.weather) return null


    const descricao = wtr.weather[0].description


    return (
        <>
            <div className='weatherMain'>
                <p className='nameCity'>{wtr.name}</p>
              
                <p className='tempTextMain'>
                    {Math.round(wtr.main?.temp)}°
                </p>
                <div className="MaxMinTemp">
                    <p className='tempText'>Máx.:{Math.round(wtr.main?.temp_max)}°</p>
                    <p className='tempText'>Min.:{Math.round(wtr.main?.temp_min)}°</p>
                </div>
  <p className='tempText'>
                    {descricao}
                </p>
                <img className='mainIncon' src={`https://openweathermap.org/img/wn/${wtr.weather?.[0]?.icon}.png`} alt="Ícone do clima" />
            </div>
        </>
    )
}

export default WeatherInfo