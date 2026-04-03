import Night from "./Night"

function Clear({ wtr }) {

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

    if (hour >= 4 && hour <= 9) return "morning"
    if (hour >= 10 && hour <= 16) return "noon"
    if (hour >= 17 && hour <= 18) return "afternoon"

    return "night"
  }

  const period = getPeriod()
  return (
    <>
      {period === "morning" && <div className="morning"></div>}
      {period === "noon" && <div className="noon"></div>}
      {period === "afternoon" && <div className="afternoon"></div>}
      {period === "night" && <Night />}

      <style>{`

.morning {
  background: linear-gradient(to top, #fdddff, #6ed2fa);
  position: fixed;
  inset: 0;
  z-index: -1;
}

.noon {
  background: linear-gradient(to bottom right, #fbffd6, #6ed2fa);
  position: fixed;
  inset: 0;
  z-index: -1;
}

.afternoon {
  background: linear-gradient(to top, #f1c471, #6ed2fa);
  position: fixed;
  inset: 0;
  z-index: -1;
}

      `}</style>
    </>
  )
}

export default Clear