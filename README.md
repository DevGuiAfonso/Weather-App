# Previsão do Tempo

App de previsão do tempo feito em React, consumindo a API do OpenWeatherMap. Mostra as condições atuais de qualquer cidade e a previsão para os próximos 5 dias, com o fundo da tela mudando de acordo com o clima em tempo real.

---

## O que tem

**Clima atual**
Temperatura, condição, umidade e sensação térmica da cidade buscada. Os dados vêm direto da API do OpenWeatherMap via Axios.

**Previsão de 5 dias**
Uma linha com os próximos dias, cada um com ícone, temperatura máxima e mínima, e condição resumida.

**Fundo dinâmico**
O background muda com o clima retornado pela API — tem componente separado pra cada condição: céu limpo de dia, céu limpo à noite, nublado, chuva e neve. É a parte mais visual do projeto.

---

## Stack

| O quê | Pra quê |
|---|---|
| React 18 | UI e gerenciamento de estado com hooks |
| Vite | Build tool e dev server |
| Axios | Requisições para a API |
| OpenWeatherMap API | Dados de clima e previsão |
| CSS modules | Estilização por componente |

---

## Estrutura

```
src/
├── App.jsx                          # componente raiz, busca e estado global
├── App.css
├── main.jsx
├── index.css
└── components/
    ├── WeatherInfo/                 # card com dados do clima atual
    │   ├── WeatherInfo.jsx
    │   └── WeatherInfo.css
    ├── Forecast5Days/               # previsão dos próximos 5 dias
    │   ├── Forecast5Days.jsx
    │   └── Forecast5Days.css
    ├── ForecastInfo/                # detalhe de cada dia da previsão
    │   ├── dailyWeather.jsx
    │   └── dailyWeather.css
    └── WeatherBackground/           # fundos animados por condição climática
        ├── Clear/
        │   ├── Clear.jsx            # dia de sol
        │   └── Night.jsx            # céu limpo à noite
        ├── Clouds/
        │   └── Clouds.jsx
        ├── Rain/
        │   └── Rain.jsx
        └── Snow/
            └── Snow.jsx
```

---

## Configurando

Você vai precisar de uma chave de API gratuita do [OpenWeatherMap](https://openweathermap.org/api).

1. Clone o repositório
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Crie um arquivo `.env` na raiz do projeto com base no `.env.example`:
   ```bash
   cp .env.example .env
   ```
4. Coloque sua chave no `.env`:
   ```
   VITE_OPENWEATHER_KEY=sua_chave_aqui
   ```
5. Rode o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

A chave é exposta no cliente via prefixo `VITE_` — padrão do Vite para variáveis de ambiente públicas. **Não commite o `.env` com sua chave real** (o `.gitignore` já cuida disso).

---

## Build para produção

```bash
npm run build
```

Os arquivos ficam em `/dist` e podem ser servidos por qualquer servidor estático.

---

## API utilizada

[OpenWeatherMap](https://openweathermap.org/) — plano gratuito cobre até 1.000 chamadas por dia, o que é mais que suficiente pra uso pessoal. O app usa dois endpoints:

- `weather` — condição atual pelo nome da cidade
- `forecast` — previsão de 5 dias em intervalos de 3 horas (o app agrupa por dia)
