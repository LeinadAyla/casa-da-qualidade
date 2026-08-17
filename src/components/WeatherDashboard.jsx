import React, { useState, useEffect } from 'react';

export default function WeatherDashboard() {
  const apiKey = '4742ba18db321c2a4fdd223c41cbcee7';
  const cities = ['Manaus', 'Sao Paulo', 'Rio de Janeiro'];
  const [weatherData, setWeatherData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchWeather() {
      try {
        const results = await Promise.all(
          cities.map(async (city) => {
            const res = await fetch(
              `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}&lang=pt_br`
            );
            return res.json();
          })
        );
        setWeatherData(results);
      } catch (error) {
        console.error('Erro ao buscar clima:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchWeather();
  }, []);

  // Mapeia o clima da API para ícones elegantes do Bootstrap Icons com cores customizadas
  const getWeatherIcon = (main) => {
    switch (main?.toLowerCase()) {
      case 'clear':
        return <i className="bi bi-sun-fill text-warning fs-1"></i>;
      case 'clouds':
        return <i className="bi bi-clouds-fill text-secondary fs-1"></i>;
      case 'rain':
      case 'drizzle':
        return <i className="bi bi-cloud-rain-heavy-fill text-primary fs-1"></i>;
      case 'thunderstorm':
        return <i className="bi bi-cloud-lightning-rain-fill text-danger fs-1"></i>;
      default:
        return <i className="bi bi-cloud-sun-fill text-success fs-1"></i>;
    }
  };

  if (loading) {
    return (
      <div className="text-center py-4 text-muted">
        <span className="spinner-border spinner-border-sm me-2"></span>Carregando dados meteorológicos...
      </div>
    );
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="fw-bold text-dark mb-0 d-flex align-items-center gap-2">
          <i className="bi bi-cloud-sun-fill text-success"></i> Monitoramento Climático (OpenWeather API)
        </h4>
        <span className="badge bg-success bg-opacity-10 text-success border border-success px-2 py-1">API Conectada & Segura</span>
      </div>
      <div className="row g-3">
        {weatherData.map((data, index) => {
          if (data.cod !== 200) return null;
          const weatherMain = data.weather[0]?.main;
          return (
            <div className="col-md-4" key={index}>
              <div className="card border-0 shadow-sm rounded-4 p-3 bg-light h-100">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <h6 className="fw-bold text-dark mb-0">
                    <i className="bi bi-geo-alt-fill text-danger me-1"></i> {data.name}, {data.sys.country}
                  </h6>
                  <span className="badge bg-white text-dark border shadow-sm px-2 py-1 fw-bold">
                    {Math.round(data.main.temp)}°C
                  </span>
                </div>
                <div className="d-flex align-items-center gap-3 my-2">
                  <div className="p-2 bg-white rounded-3 shadow-sm border d-flex align-items-center justify-content-center" style={{ width: '64px', height: '64px' }}>
                    {getWeatherIcon(weatherMain)}
                  </div>
                  <div>
                    <span className="text-capitalize fw-semibold text-dark d-block">
                      {data.weather[0].description}
                    </span>
                    <div className="text-muted small mt-1 d-flex flex-column gap-1">
                      <span><i className="bi bi-droplet-fill text-primary me-1"></i> Umidade: <strong>{data.main.humidity}%</strong></span>
                      <span><i className="bi bi-wind text-secondary me-1"></i> Vento: <strong>{data.wind.speed} m/s</strong></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
