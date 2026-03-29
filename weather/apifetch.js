// Generate twinkling stars
const starsEl = document.getElementById('stars');
for (let i = 0; i < 120; i++) {
    const s = document.createElement('div');
    s.className = 'star';
    const size = Math.random() * 2 + 0.5;
    s.style.cssText = `
        width:${size}px; height:${size}px;
        left:${Math.random() * 100}%;
        top:${Math.random() * 100}%;
        --dur:${2 + Math.random() * 4}s;
        --max-opacity:${0.2 + Math.random() * 0.6};
        animation-delay:${Math.random() * 5}s;
    `;
    starsEl.appendChild(s);
}

async function getweather() {
    const city = document.getElementById("city").value.trim();
    const btn  = document.getElementById("button");
    const err  = document.getElementById("error");
    const res  = document.getElementById("weather-result");
    const div  = document.getElementById("divider");

    if (!city) return;

    btn.classList.add("loading");
    btn.textContent = "Fetching…";
    err.classList.remove("visible");
    res.classList.remove("visible");

    try {
        const apikey = "e2a346e09ead95c0bb6cbe4375e1fd1e";
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apikey}&units=metric`;

        const response = await fetch(url);
        const data = await response.json();

        if (data.cod !== 200) throw new Error("City not found");

        document.getElementById("city-name").textContent    = data.name + (data.sys?.country ? `, ${data.sys.country}` : '');
        document.getElementById("weather-desc").textContent = data.weather[0].description;
        document.getElementById("temp").textContent         = Math.round(data.main.temp);
        document.getElementById("feels").textContent        = Math.round(data.main.feels_like) + "°";
        document.getElementById("humidity").textContent     = data.main.humidity + "%";
        document.getElementById("wind").textContent         = Math.round(data.wind.speed) + " m/s";

        div.style.display = "block";
        res.classList.add("visible");
    } catch (e) {
        div.style.display = "none";
        err.classList.add("visible");
    } finally {
        btn.classList.remove("loading");
        btn.textContent = "Get Weather";
    }
}

document.getElementById("city").addEventListener("keydown", e => {
    if (e.key === "Enter") getweather();
});