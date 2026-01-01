// DOM Elements
const searchBtn = document.getElementById('search-btn');
const searchInput = document.getElementById('search-input');
const celsiusBtn = document.getElementById('celsius-btn');
const fahrenheitBtn = document.getElementById('fahrenheit-btn');
const errorMessage = document.getElementById('error-message');
const currentLoading = document.getElementById('current-loading');
const currentContent = document.getElementById('current-weather-content');
const forecastContainer = document.getElementById('forecast-container');
const cityCards = document.querySelectorAll('.city-card');

// State variables
let currentUnit = 'celsius';
let currentData = null;

// Pakistani cities with coordinates
const pakistaniCities = {
    'Karachi': { lat: 24.8607, lon: 67.0011 },
    'Lahore': { lat: 31.5497, lon: 74.3436 },
    'Islamabad': { lat: 33.6844, lon: 73.0479 },
    'Peshawar': { lat: 34.0151, lon: 71.5249 },
    'Quetta': { lat: 30.1798, lon: 66.9750 },
    'Faisalabad': { lat: 31.4504, lon: 73.1350 },
    'Multan': { lat: 30.1575, lon: 71.5249 },
    'Rawalpindi': { lat: 33.5651, lon: 73.0169 },
    'Gujranwala': { lat: 32.1877, lon: 74.1945 },
    'Sialkot': { lat: 32.4945, lon: 74.5229 }
};

// Initialize the app
function init() {
    // Set current date
    document.getElementById('date').textContent = getFormattedDate();
    
    // Event listeners
    searchBtn.addEventListener('click', handleSearch);
    searchInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') handleSearch();
    });
    
    celsiusBtn.addEventListener('click', () => switchUnit('celsius'));
    fahrenheitBtn.addEventListener('click', () => switchUnit('fahrenheit'));
    
    // Add click events to city cards
    cityCards.forEach(card => {
        card.addEventListener('click', () => {
            const city = card.getAttribute('data-city');
            searchInput.value = city;
            getWeatherByCity(city);
        });
    });
    
    // Get weather for default city (Islamabad)
    getWeatherByCity('Islamabad');
}

// Handle search functionality
function handleSearch() {
    const city = searchInput.value.trim();
    if (city) {
        getWeatherByCity(city);
    }
}

// Switch temperature unit
function switchUnit(unit) {
    if (unit === currentUnit) return;
    
    currentUnit = unit;
    
    // Update UI for active button
    if (unit === 'celsius') {
        celsiusBtn.classList.add('active');
        fahrenheitBtn.classList.remove('active');
    } else {
        celsiusBtn.classList.add('active');
        celsiusBtn.classList.remove('active');
        fahrenheitBtn.classList.add('active');
    }
    
    // Update temperatures if we have data
    if (currentData) {
        updateWeatherDisplay(currentData);
    }
}

// Get weather by city name
function getWeatherByCity(city) {
    // Show loading states
    currentLoading.style.display = 'block';
    currentContent.style.display = 'none';
    errorMessage.style.display = 'none';
    
    // Check if the city is in our predefined list
    if (pakistaniCities[city]) {
        // Simulate API call with timeout
        setTimeout(() => {
            // Sample data for demonstration
            const weatherData = generateWeatherData(city);
            
            currentData = weatherData;
            updateWeatherDisplay(weatherData);
            
            // Hide loading states, show content
            currentLoading.style.display = 'none';
            currentContent.style.display = 'block';
        }, 1000);
    } else {
        // Show error for cities not in Pakistan
        showError('City not found. Please enter a valid Pakistani city.');
    }
}

// Generate sample weather data for demonstration
function generateWeatherData(city) {
    // Different weather patterns for different cities
    const cityWeatherPatterns = {
        'Karachi': { temp: 32, desc: 'Sunny', icon: 'fa-sun', humidity: 65, wind: 18, feelsLike: 35 },
        'Lahore': { temp: 30, desc: 'Partly Cloudy', icon: 'fa-cloud-sun', humidity: 55, wind: 12, feelsLike: 32 },
        'Islamabad': { temp: 28, desc: 'Sunny', icon: 'fa-sun', humidity: 45, wind: 10, feelsLike: 30 },
        'Peshawar': { temp: 31, desc: 'Sunny', icon: 'fa-sun', humidity: 40, wind: 14, feelsLike: 33 },
        'Quetta': { temp: 25, desc: 'Cloudy', icon: 'fa-cloud', humidity: 35, wind: 16, feelsLike: 26 },
        'Faisalabad': { temp: 29, desc: 'Partly Cloudy', icon: 'fa-cloud-sun', humidity: 50, wind: 11, feelsLike: 31 },
        'Multan': { temp: 33, desc: 'Sunny', icon: 'fa-sun', humidity: 45, wind: 13, feelsLike: 36 },
        'Rawalpindi': { temp: 27, desc: 'Sunny', icon: 'fa-sun', humidity: 48, wind: 9, feelsLike: 29 },
        'Gujranwala': { temp: 30, desc: 'Partly Cloudy', icon: 'fa-cloud-sun', humidity: 52, wind: 10, feelsLike: 32 },
        'Sialkot': { temp: 28, desc: 'Cloudy', icon: 'fa-cloud', humidity: 60, wind: 8, feelsLike: 30 }
    };
    
    const pattern = cityWeatherPatterns[city] || { 
        temp: 30, 
        desc: 'Sunny', 
        icon: 'fa-sun', 
        humidity: 50, 
        wind: 10, 
        feelsLike: 32 
    };
    
    // Convert to Fahrenheit for conversion demonstration
    const tempF = Math.floor((pattern.temp * 9/5) + 32);
    const feelsLikeF = Math.floor((pattern.feelsLike * 9/5) + 32);
    
    return {
        location: `${city}, Pakistan`,
        temperature: {
            celsius: pattern.temp,
            fahrenheit: tempF
        },
        description: pattern.desc,
        icon: pattern.icon,
        wind: {
            speed: pattern.wind,
            unit: 'km/h'
        },
        humidity: pattern.humidity,
        pressure: 1015,
        feelsLike: {
            celsius: pattern.feelsLike,
            fahrenheit: feelsLikeF
        },
        forecast: generateForecastData()
    };
}

// Generate sample forecast data
function generateForecastData() {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const icons = ['fa-sun', 'fa-cloud', 'fa-cloud-sun', 'fa-cloud-rain', 'fa-bolt'];
    const descriptions = ['Sunny', 'Cloudy', 'Partly Cloudy', 'Light Rain', 'Thunderstorm'];
    
    const forecast = [];
    
    // Generate 5-day forecast
    for (let i = 1; i <= 5; i++) {
        const date = new Date();
        date.setDate(date.getDate() + i);
        const day = days[date.getDay()];
        
        const tempC = Math.floor(Math.random() * 10) + 20; // 20-30°C
        const tempF = Math.floor((tempC * 9/5) + 32);
        const iconIndex = Math.floor(Math.random() * icons.length);
        
        forecast.push({
            day: day,
            tempC: tempC,
            tempF: tempF,
            icon: icons[iconIndex],
            description: descriptions[iconIndex]
        });
    }
    
    return forecast;
}

// Update weather display with new data
function updateWeatherDisplay(data) {
    // Update current weather
    document.getElementById('location').textContent = data.location;
    document.getElementById('weather-icon').className = `fas ${data.icon}`;
    document.getElementById('description').textContent = data.description;
    document.getElementById('wind').textContent = `${data.wind.speed} ${data.wind.unit}`;
    document.getElementById('humidity').textContent = `${data.humidity}%`;
    document.getElementById('pressure').textContent = `${data.pressure} hPa`;
    
    // Update temperature based on selected unit
    const tempElement = document.getElementById('temperature');
    const feelsLikeElement = document.getElementById('feels-like');
    
    if (currentUnit === 'celsius') {
        tempElement.textContent = `${data.temperature.celsius}°C`;
        feelsLikeElement.textContent = `${data.feelsLike.celsius}°C`;
    } else {
        tempElement.textContent = `${data.temperature.fahrenheit}°F`;
        feelsLikeElement.textContent = `${data.feelsLike.fahrenheit}°F`;
    }
    
    // Update forecast
    updateForecastDisplay(data.forecast);
}

// Update forecast display
function updateForecastDisplay(forecastData) {
    forecastContainer.innerHTML = '';
    
    // Add forecast items
    forecastData.forEach(day => {
        const temp = currentUnit === 'celsius' 
            ? `${day.tempC}°C` 
            : `${day.tempF}°F`;
        
        forecastContainer.innerHTML += `
            <div class="forecast-card">
                <div class="forecast-day">${day.day}</div>
                <div class="forecast-icon"><i class="fas ${day.icon}"></i></div>
                <div class="forecast-temp">${temp}</div>
                <div class="forecast-desc">${day.description}</div>
            </div>
        `;
    });
}

// Show error message
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.style.display = 'block';
    
    // Hide error after 5 seconds
    setTimeout(() => {
        errorMessage.style.display = 'none';
    }, 5000);
}

// Get formatted date
function getFormattedDate() {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date().toLocaleDateString('en-US', options);
}

// Initialize the app when the DOM is loaded
document.addEventListener('DOMContentLoaded', init);
