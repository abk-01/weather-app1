"use client";

import { useQuery } from "@tanstack/react-query";
import { MdClose, MdAir, MdLocationOn, MdAccessTime, MdVisibility, MdCompress, MdOpacity } from "react-icons/md";
import { WiSunrise, WiSunset, WiThermometer, WiHumidity } from "react-icons/wi";
import WeatherIcon from "./WeatherIcon";

type Props = {
  cityId: number;
  gradient: string;
  onClose: () => void;
};

type CurrentWeather = {
  name: string;
  sys: { country: string; sunrise: number; sunset: number };
  main: {
    temp: number;
    temp_min: number;
    temp_max: number;
    humidity: number;
    pressure: number;
    feels_like: number;
  };
  weather: { description: string; main: string; icon: string }[];
  wind: { speed: number; deg: number };
  visibility: number;
  timezone: number;
  dt: number;
  coord: { lat: number; lon: number };
};

export default function PreviewCard({ cityId, gradient, onClose }: Props) {
  const { isLoading, isError, error, data } = useQuery<CurrentWeather>({
    queryKey: ["preview", cityId],
    queryFn: async () => {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?id=${cityId}&appid=2726bcc1e7adc542b9032ea15051c552&units=metric`
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    },
  });

  if (isLoading) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
        <div className="bg-slate-800 rounded-xl p-8 mx-4 max-w-lg w-full">
          <div className="text-center text-white">Loading weather details...</div>
        </div>
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
        <div className="bg-slate-800 rounded-xl p-8 mx-4 max-w-lg w-full">
          <div className="text-center">
            <p className="text-white mb-2">Failed to load weather data</p>
            <p className="text-white/60 text-sm mb-4">{(error as Error)?.message}</p>
            <button 
              onClick={onClose}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    );
  }

  const temp = Math.round(data.main.temp);
  const feelsLike = Math.round(data.main.feels_like);
  const min = Math.round(data.main.temp_min);
  const max = Math.round(data.main.temp_max);
  const desc = data.weather[0]?.description ?? "";
  const mainWeather = data.weather[0]?.main ?? "";
  const icon = data.weather[0]?.icon ?? "01d";

  const local = new Date((data.dt + data.timezone) * 1000);
  const timeText = local.toLocaleString(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const windDirection = (deg: number) => {
    const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
    return directions[Math.round(deg / 22.5) % 16];
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-slate-900 rounded-2xl overflow-hidden shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header with gradient */}
        <div className={`relative bg-gradient-to-br ${gradient} p-6`}>
          {/* Cloud backdrop */}
          <CloudBackdrop />
          
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute right-4 top-4 text-white/90 hover:text-white bg-black/20 hover:bg-black/30 rounded-full p-2 transition-colors z-10"
          >
            <MdClose size={20} />
          </button>

          {/* Main weather info */}
          <div className="relative z-10 text-white pr-12">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h2 className="text-2xl font-bold flex items-center gap-2">
                  <MdLocationOn />
                  {data.name}, {data.sys.country}
                </h2>
                <p className="text-white/90 text-sm flex items-center gap-1 mt-1">
                  <MdAccessTime size={16} />
                  {timeText}
                </p>
              </div>
              <div className="text-right ml-4">
                <div className="text-5xl font-bold">{temp}°C</div>
                <div className="text-lg text-white/90">Feels like {feelsLike}°C</div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <WeatherIcon iconName={icon} size={80} />
                <div>
                  <div className="text-xl font-semibold capitalize">{desc}</div>
                  <div className="text-white/90">{mainWeather}</div>
                  <div className="text-sm text-white/80 mt-1">
                    H: {max}°C  L: {min}°C
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed weather information */}
        <div className="p-6 space-y-6">
          {/* Temperature and Feel */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-800/50 rounded-lg p-4">
              <div className="flex items-center gap-2 text-blue-400 mb-2">
                <WiThermometer size={24} />
                <span className="font-semibold">Temperature</span>
              </div>
              <div className="text-white">
                <div className="text-2xl font-bold">{temp}°C</div>
                <div className="text-sm text-white/70">Feels like {feelsLike}°C</div>
                <div className="text-xs text-white/60 mt-1">Range: {min}°C - {max}°C</div>
              </div>
            </div>

            <div className="bg-slate-800/50 rounded-lg p-4">
              <div className="flex items-center gap-2 text-cyan-400 mb-2">
                <WiHumidity size={24} />
                <span className="font-semibold">Humidity</span>
              </div>
              <div className="text-white">
                <div className="text-2xl font-bold">{data.main.humidity}%</div>
                <div className="text-xs text-white/60 mt-1">
                  {data.main.humidity > 70 ? 'High humidity' : 
                   data.main.humidity > 40 ? 'Moderate humidity' : 'Low humidity'}
                </div>
              </div>
            </div>
          </div>

          {/* Wind and Pressure */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-800/50 rounded-lg p-4">
              <div className="flex items-center gap-2 text-green-400 mb-2">
                <MdAir size={20} />
                <span className="font-semibold">Wind</span>
              </div>
              <div className="text-white">
                <div className="text-xl font-bold">{Math.round(data.wind.speed)} m/s</div>
                <div className="text-sm text-white/70">
                  Direction: {windDirection(data.wind.deg)} ({data.wind.deg}°)
                </div>
              </div>
            </div>

            <div className="bg-slate-800/50 rounded-lg p-4">
              <div className="flex items-center gap-2 text-purple-400 mb-2">
                <MdCompress size={20} />
                <span className="font-semibold">Pressure</span>
              </div>
              <div className="text-white">
                <div className="text-xl font-bold">{data.main.pressure} hPa</div>
                <div className="text-xs text-white/60 mt-1">
                  {data.main.pressure > 1013 ? 'High pressure' : 'Low pressure'}
                </div>
              </div>
            </div>
          </div>

          {/* Visibility and Sun Times */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-slate-800/50 rounded-lg p-4">
              <div className="flex items-center gap-2 text-yellow-400 mb-2">
                <MdVisibility size={20} />
                <span className="font-semibold text-sm">Visibility</span>
              </div>
              <div className="text-white">
                <div className="text-lg font-bold">{(data.visibility / 1000).toFixed(1)} km</div>
              </div>
            </div>

            <div className="bg-slate-800/50 rounded-lg p-4">
              <div className="flex items-center gap-2 text-orange-400 mb-2">
                <WiSunrise size={24} />
                <span className="font-semibold text-sm">Sunrise</span>
              </div>
              <div className="text-white">
                <div className="text-lg font-bold">
                  {new Date((data.sys.sunrise + data.timezone) * 1000).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </div>
              </div>
            </div>

            <div className="bg-slate-800/50 rounded-lg p-4">
              <div className="flex items-center gap-2 text-indigo-400 mb-2">
                <WiSunset size={24} />
                <span className="font-semibold text-sm">Sunset</span>
              </div>
              <div className="text-white">
                <div className="text-lg font-bold">
                  {new Date((data.sys.sunset + data.timezone) * 1000).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Coordinates */}
          <div className="bg-slate-800/30 rounded-lg p-4">
            <div className="text-white/70 text-sm mb-1">Coordinates</div>
            <div className="text-white font-mono">
              {data.coord.lat.toFixed(4)}°N, {data.coord.lon.toFixed(4)}°E
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Cloud backdrop SVG (embedded) */
function CloudBackdrop() {
  return (
    <svg
      className="absolute inset-0 w-full h-full opacity-20 mix-blend-screen pointer-events-none"
      viewBox="0 0 800 220"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      <defs>
        <linearGradient id="previewCloudFade" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="white" stopOpacity="0.9" />
          <stop offset="100%" stopColor="white" stopOpacity="0.2" />
        </linearGradient>
        <filter id="previewBlur10" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>

      {/* back layer */}
      <g filter="url(#previewBlur10)">
        <circle cx="90" cy="140" r="60" fill="url(#previewCloudFade)" />
        <circle cx="160" cy="120" r="80" fill="url(#previewCloudFade)" />
        <circle cx="240" cy="145" r="70" fill="url(#previewCloudFade)" />
        <circle cx="330" cy="125" r="85" fill="url(#previewCloudFade)" />
        <circle cx="420" cy="145" r="70" fill="url(#previewCloudFade)" />
        <circle cx="510" cy="120" r="90" fill="url(#previewCloudFade)" />
        <circle cx="610" cy="140" r="75" fill="url(#previewCloudFade)" />
        <circle cx="710" cy="130" r="85" fill="url(#previewCloudFade)" />
      </g>

      {/* front puffs */}
      <g filter="url(#previewBlur10)" opacity="0.9">
        <circle cx="180" cy="160" r="38" fill="url(#previewCloudFade)" />
        <circle cx="260" cy="165" r="42" fill="url(#previewCloudFade)" />
        <circle cx="345" cy="165" r="36" fill="url(#previewCloudFade)" />
        <circle cx="430" cy="165" r="44" fill="url(#previewCloudFade)" />
        <circle cx="520" cy="165" r="38" fill="url(#previewCloudFade)" />
        <circle cx="600" cy="165" r="42" fill="url(#previewCloudFade)" />
      </g>
    </svg>
  );
}