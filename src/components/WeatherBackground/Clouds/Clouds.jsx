
function Clouds({ wtr }) {
  if (!wtr) return null

  function getCityHour() {
    const utc =
      Date.now() + new Date().getTimezoneOffset() * 60000

    const cityTime =
      new Date(utc + wtr.timezone * 1000)

    return cityTime.getHours()
  }

  function getPeriod() {
    const hour = getCityHour()

    if (hour >= 4 && hour <= 9) return "morning-clouds"
    if (hour >= 10 && hour <= 16) return "noon-clouds"
    if (hour >= 17 && hour <= 18) return "afternoon-clouds"

    return "night-clouds"
  }

  const period = getPeriod()

  return (
    <>
      <div className={period}></div>

      <style>{`
.morning-clouds {
  background: linear-gradient(to top, #d3c9d3, #2e2e2e);
  position: fixed;
  inset: 0;
  z-index: -1;
}

.noon-clouds {
  background: linear-gradient(to bottom right, #caddf1, #626668);
  position: fixed;
  inset: 0;
  z-index: -1;
}

.afternoon-clouds {
  background: linear-gradient(to top, #4e4e4e, #92856b);
  position: fixed;
  inset: 0;
  z-index: -1;
}

.night-clouds {
  background: linear-gradient(to top, #020111, #1b1b20);
  position: fixed;
  inset: 0;
  z-index: -1;
  

}
      `}</style>
    </>
  )
}


export default Clouds;