const apiKey = "1fb630af7dda47409b322340260807";
async function getWeather(){
    const city = document.getElementById("city").value;
    if(city == ""){
        alert("Please enter valid city name");
        return;
    }
    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=yes`;
     try{
        const response = await fetch(url);
        const data = await  response.json();
    if(data.error){
        document.getElementById("weather").innerHTML = 
        `<p class="error">${data.error.message} </p>`;
        return;
    }
    document.getElementById("weather").innerHTML = `
    <h2> ${data.location.name}, ${data.location.country}</h2>
    <img src="https:${data.current.condition.icon}" alt="Weather Icon">
        <div class="temp">${data.current.temp_c} degree celcius</div>
        <h3>${data.current.condition.text}</h3>

    <div class="details">
        <div class="box">
            <h4>Humidity</h4>
            <p>${data.current.humidity}%</p>
        </div>

        <div class="box">
        <h4>Wind</h4>
        <p>${data.current.wind_kph}km/h</p>
        </div>
    </div>

    <br>

    <div class="details">
    <div class="box">
        <h4>Feels Like</h4>
        <p>${data.current.feelslike_c}degree Celcius</p>
        </div>

    <div class="box">
        <h4>UV Index </h4>
        <p>${data.current.uv}</p>
        </div>
    </div>`;
   
}   catch (error){
    document.getElementById("weather").innerHTML =
    `<p class="error">Something went wrong. Please try again</p>`;
}
}