async function getWeather(city) {
  try {
    const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?unitGroup=metric&include=current&contentType=json`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Weather API error: ${response.status}`);
    }

    const data = await response.json();

    // console.log(data.currentConditions);
    console.log(`The temperature is ${data.currentConditions.temp}`)
    console.log(`The weather condition is ${data.currentConditions.icon}`)
    console.log(`The humidity is ${data.currentConditions.humidity}`)


  } catch (error) {
    console.log(error);
  }
}

getWeather('Accra,Ghana');
getWeather('London,UK')