import { useState } from "react";

type WeatherData = {
  city: string;
  country: string;
  temperature: string;
  condition: string;
  humidity: string;
  wind: string;
  icon: string;
};

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<WeatherData | null>(null);

  const getWeather = () => {
    if (city.trim() === "") {
      alert("Please enter city name");
      return;
    }

    if (city.toLowerCase() === "hyderabad") {
      setWeather({
        city: "Hyderabad",
        country: "India",
        temperature: "34°C",
        condition: "Sunny",
        humidity: "60%",
        wind: "12 km/h",
        icon: "☀️",
      });
    } else if (city.toLowerCase() === "london") {
      setWeather({
        city: "London",
        country: "United Kingdom",
        temperature: "14°C",
        condition: "Rainy",
        humidity: "75%",
        wind: "20 km/h",
        icon: "🌧️",
      });
    } else if (city.toLowerCase() === "new york") {
      setWeather({
        city: "New York",
        country: "USA",
        temperature: "20°C",
        condition: "Cloudy",
        humidity: "55%",
        wind: "15 km/h",
        icon: "☁️",
      });
    } else {
      setWeather({
        city: city,
        country: "Unknown",
        temperature: "30°C",
        condition: "Clear Sky",
        humidity: "50%",
        wind: "10 km/h",
        icon: "🌤️",
      });
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #1e3c72, #2a5298)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
        fontFamily: "Arial",
      }}
    >
      {/* Main Card */}
      <div
        style={{
          width: "420px",
          background: "rgba(255,255,255,0.15)",
          backdropFilter: "blur(15px)",
          borderRadius: "25px",
          padding: "35px",
          boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
          color: "white",
        }}
      >
        {/* App Title */}
        <h1
          style={{
            textAlign: "center",
            marginBottom: "30px",
            fontSize: "40px",
          }}
        >
          Weather App
        </h1>

        {/* Search Box */}
        <div
          style={{
            display: "flex",
            gap: "10px",
          }}
        >
          <input
            type="text"
            placeholder="Search city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            style={{
              flex: 1,
              padding: "14px",
              borderRadius: "12px",
              border: "none",
              outline: "none",
              fontSize: "16px",
            }}
          />

          <button
            onClick={getWeather}
            style={{
              padding: "14px 20px",
              borderRadius: "12px",
              border: "none",
              backgroundColor: "#38bdf8",
              color: "white",
              fontSize: "16px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Search
          </button>
        </div>

        {/* Weather Details */}
        {weather && (
          <div
            style={{
              marginTop: "35px",
              textAlign: "center",
            }}
          >
            {/* Icon */}
            <div
              style={{
                fontSize: "80px",
              }}
            >
              {weather.icon}
            </div>

            {/* City */}
            <h2
              style={{
                fontSize: "35px",
                marginTop: "10px",
              }}
            >
              {weather.city}
            </h2>

            <p
              style={{
                fontSize: "18px",
                opacity: 0.8,
              }}
            >
              {weather.country}
            </p>

            {/* Temperature */}
            <h1
              style={{
                fontSize: "70px",
                margin: "15px 0",
              }}
            >
              {weather.temperature}
            </h1>

            {/* Condition */}
            <h3
              style={{
                fontSize: "28px",
                marginBottom: "25px",
              }}
            >
              {weather.condition}
            </h3>

            {/* Info Cards */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: "15px",
              }}
            >
              {/* Humidity */}
              <div
                style={{
                  flex: 1,
                  backgroundColor: "rgba(255,255,255,0.2)",
                  padding: "20px",
                  borderRadius: "15px",
                }}
              >
                <h4>Humidity</h4>

                <p
                  style={{
                    fontSize: "22px",
                    marginTop: "10px",
                  }}
                >
                  {weather.humidity}
                </p>
              </div>

              {/* Wind */}
              <div
                style={{
                  flex: 1,
                  backgroundColor: "rgba(255,255,255,0.2)",
                  padding: "20px",
                  borderRadius: "15px",
                }}
              >
                <h4>Wind</h4>

                <p
                  style={{
                    fontSize: "22px",
                    marginTop: "10px",
                  }}
                >
                  {weather.wind}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;