
function Night() {
  return (
    <>
        <div className="night">
          <div className="heading"></div>
          <div className="icons"></div>
      </div>


      <style>{
        `

.night {
  position: fixed;
  min-height: 100vh;
  inset: 0;
  z-index: -10;
  background-color: #04040f;
  background-attachment: fixed;
  margin: 0;
}

.heading::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 4px; /* Diminuí um pouco para não parecerem bolas gigantes */
  height: 4px;
  border-radius: 50%;
  /* Espalhadas por uma área de 1000px x 800px */
  box-shadow: 
    150px 450px #fff, 780px 176px #fff, 40px 650px #fff,
    600px 180px #fff, 120px 830px #fff, 980px 476px #fff, 220px 290px #fff,
    520px 750px #fff, 800px 220px #fff, 50px 950px #fff, 910px 230px #fff,
    300px 100px #fff, 450px 550px #fff, 850px 800px #fff, 100px 200px #fff;
  z-index: -1;
  transition: 1s ease;
  animation: 1.5s glowing-stars linear alternate infinite;
}

/* Estrelas Médias (Camada 1) */
.icons::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 2px;
  height: 2px;
  border-radius: 50%;
  box-shadow: 
    140px 20px #fff, 825px 120px #fff, 70px 420px #fff, 200px 730px #fff,
    610px 380px #fff, 280px 880px #fff, 950px 350px #fff, 280px 230px #fff,
    20px 190px #fff, 750px 600px #fff, 380px 80px #fff, 520px 50px #fff,
    900px 900px #fff, 450px 800px #fff, 100px 500px #fff, 600px 100px #fff,
    330px 450px #fff, 770px 250px #fff, 50px 150px #fff, 880px 420px #fff;
  z-index: -1;
  transition: 1.5s ease;
  animation: 2s glowing-stars linear alternate infinite;
  animation-delay: 0.4s;
}

/* Estrelas Pequenas/Distantes (Camada 2) */
.icons::after {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 1px;
  height: 1px;
  border-radius: 50%;
  box-shadow: 
    490px 330px #fff, 920px 800px #fff, 320px 580px #fff, 180px 950px #fff,
    546px 170px #fff, 720px 480px #fff, 370px 150px #fff, 200px 250px #fff,
    80px 20px #fff, 690px 50px #fff, 270px 820px #fff, 120px 230px #fff,
    850px 10px #fff, 150px 769px #fff, 400px 400px #fff, 10px 900px #fff,
    550px 650px #fff, 300px 20px #fff, 700px 300px #fff, 950px 50px #fff,
    50px 300px #fff, 820px 600px #fff, 450px 150px #fff, 620px 880px #fff;
  z-index: -1;
  transition: 2s ease;
  animation: 2.5s glowing-stars linear alternate infinite;
  animation-delay: 0.8s;
}

/*Lua*/
.heading::after {
  content: "";
  top: 1%;
  left: 1%;
  position: absolute;
  width: 11em;
  height: 11em;
  border-radius: 50%;
  background: #f9f9fb;
  box-shadow: 0px 0px 100px rgba(255, 255, 255, 0.8),
    0px 0px 100px rgba(253, 255, 148, 0.8), inset #ffffff 0px 0px 40px -12px;
  transition: 0.4s ease-in-out;
  z-index: -1;
}

/*Animação das estrelas*/
@keyframes glowing-stars {
  0% {
    opacity: 0;
  }

  50% {
    opacity: 1;
  }

  100% {
    opacity: 0;
  }
}

`
      }</style>
    </>
  )
}
export default Night