



let search_btn=document.getElementById('search-btn');
let inp=document.querySelector('#search');
let container_w=document.querySelector(".weather-container");
let q;
let temp_f=document.getElementById('tem-feels');
let temp_p=document.getElementById('temp');
let weather_c=document.getElementById('ex-i');
let location_h1=document.getElementById('location');
let humidity_percentage=document.getElementById("humidity-per");
let vis_dis=document.getElementById('visibility-dis');
let w_speed=document.getElementById('wind-speed');
search_btn.addEventListener("click",async function(){
    if(inp.value){
         q=inp.value;
        inp.value="";
    }
    else {
        alert("enter city name");
    }
     const city = q;
    
  const realUrl = `https://api.weatherapi.com/v1/forecast.json?key=95270c5dc57b47dc98d21228251407&q=${city}&aqi=no`;
  const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(realUrl)}`;

  try {
    const res = await fetch(proxyUrl);
    const proxyData = await res.json();
    const data = JSON.parse(proxyData.contents);
    location_h1.innerText=data.location.name;
    let h=document.getElementById('humidity');
    let v=document.getElementById('visibility');
    let w=document.getElementById('wind');
    let c=document.querySelector('.weather-bottom');
    
    temp_p.innerHTML=`${data.current.temp_c}<sup>o</sup>C`;
    humidity_percentage.innerHTML=`${data.current.humidity} %`;
    w_speed.innerHTML=`${data.current.wind_kph} kmph`;
    vis_dis.innerHTML=`${data.current.vis_km} Kms`;
    temp_f.innerHTML=`Feels like ${data.current.feelslike_c}<sup>o</sup>C`;
    let icon=document.getElementById('icon');
    h.innerText="Humidity";
    v.innerText="Visiblity";
    w.innerText="Wind";
    c.style.border="0.025px solid yellow";

    console.log(data.location.name)
    console.log(data);
    let condition=data.current.condition.text.toLowerCase();
    if(data.current.is_day){
        if(condition.includes("rain")){

icon.innerHTML=`<i class="fa-solid fa-cloud-sun-rain"></i>`

    }
    else if(condition.includes("cloud")){
       
        icon.innerHTML=`<i class="fa-solid fa-cloud-sun"></i>`

    }
    else {
      icon.innerHTML=`<i class="fa-solid fa-sun"></i>`

    }

    }
    else{
        icon.innerHTML=`<i class="fa-solid fa-moon"></i>`
    }
// weather_c.innerText=data.current.condition.text;
   
    
  } catch (err) {
    console.error("Failed to fetch weather data:", err);
  }



})

