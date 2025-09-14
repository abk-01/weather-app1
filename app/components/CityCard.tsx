"use client";

import { useQuery } from "@tanstack/react-query";
import { MdClose, MdAir } from "react-icons/md";
import WeatherIcon from "./WeatherIcon";

type Props = {
  cityId: number;
  gradient: string; // e.g. "from-sky-500 to-sky-600"
  onRemove?: () => void;
  onClick?: () => void;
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
  };
  weather: { description: string; icon: string }[];
  wind: { speed: number; deg: number };
  visibility: number;
  timezone: number;
  dt: number;
};

export default function CityCard({ cityId, gradient, onRemove, onClick }: Props) {
  const { isLoading, isError, error, data, refetch } = useQuery<CurrentWeather>({
    queryKey: ["current", cityId],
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
      <div className="rounded-xl bg-slate-800/70 border border-white/10 p-6 h-60 grid place-items-center">
        <p className="text-white/70">Loading...</p>
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="rounded-xl bg-slate-800/70 border border-white/10 p-6 h-60 grid place-items-center text-center">
        <div>
          <p className="mb-2">
            Failed to load city <b>{cityId}</b>.
          </p>
          <p className="text-white/60 text-sm mb-3">
            {(error as Error)?.message}
          </p>
          <button onClick={() => refetch()} className="underline">
            Try again
          </button>
        </div>
      </div>
    );
  }

  const temp = Math.round(data.main.temp);
  const min = Math.round(data.main.temp_min);
  const max = Math.round(data.main.temp_max);
  const desc = data.weather[0]?.description ?? "";
  const icon = data.weather[0]?.icon ?? "01d";

  const local = new Date((data.dt + data.timezone) * 1000);
  const timeText = local.toLocaleString(undefined, {
    hour: "numeric",
    minute: "2-digit",
  });

  return (
    <article 
      className="rounded-xl overflow-hidden shadow-lg bg-slate-800/60 border border-white/10 cursor-pointer hover:bg-slate-800/80 transition-colors"
      onClick={onClick}
    >
      {/* Top colored band with clouds */}
      <div className={`relative bg-gradient-to-r ${gradient} p-5`}>
        {/* Cloud background layer */}
        <CloudBackdrop />

        {onRemove && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onRemove();
            }}
            className="absolute right-2 top-2 text-white/90 hover:text-white z-10"
            title="Remove"
          >
            <MdClose />
          </button>
        )}

        <div className="relative z-10 flex items-start justify-between">
          <div className="text-white">
            <h3 className="text-lg font-semibold">
              {data.name}, {data.sys.country}
            </h3>
            <p className="text-xs text-white/90">{timeText}</p>
            <p className="text-sm capitalize mt-2">{desc}</p>
          </div>

          <div className="flex items-center gap-3">
            <WeatherIcon iconName={icon} size={64} />
            <div className="text-4xl font-bold">{temp}°C</div>
          </div>
        </div>

        <p className="relative z-10 text-xs mt-2">
          Temp Min: {min}°C &nbsp;•&nbsp; Temp Max: {max}°C
        </p>
      </div>

      {/* Bottom stats strip */}
      <div className="grid grid-cols-3 gap-4 p-4 text-sm">
        <div>
          <div className="text-white/70">Pressure</div>
          <div className="font-semibold">{data.main.pressure} hPa</div>
        </div>
        <div>
          <div className="text-white/70">Humidity</div>
          <div className="font-semibold">{data.main.humidity}%</div>
        </div>
        <div className="flex items-center gap-2">
          <MdAir className="text-white/70" />
          <div>
            <div className="text-white/70 leading-4">Wind</div>
            <div className="font-semibold leading-4">
              {Math.round(data.wind.speed)} m/s {data.wind.deg}°
            </div>
          </div>
        </div>
        <div>
          <div className="text-white/70">Visibility</div>
          <div className="font-semibold">
            {(data.visibility / 1000).toFixed(1)} km
          </div>
        </div>
        <div>
          <div className="text-white/70">Sunrise</div>
          <div className="font-semibold">
            {new Date((data.sys.sunrise + data.timezone) * 1000).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </div>
        </div>
        <div>
          <div className="text-white/70">Sunset</div>
          <div className="font-semibold">
            {new Date((data.sys.sunset + data.timezone) * 1000).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </div>
        </div>
      </div>
    </article>
  );
}

/** Cloud backdrop SVG (embedded) */
function CloudBackdrop() {
  return (
    <svg
      className="absolute inset-0 w-full h-full opacity-25 mix-blend-screen pointer-events-none"
      viewBox="0 0 800 220"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      <defs>
        <linearGradient id="cloudFade" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="white" stopOpacity="0.9" />
          <stop offset="100%" stopColor="white" stopOpacity="0.2" />
        </linearGradient>
        <filter id="blur10" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>

      {/* back layer */}
      <g filter="url(#blur10)">
        <circle cx="90" cy="140" r="60" fill="url(#cloudFade)" />
        <circle cx="160" cy="120" r="80" fill="url(#cloudFade)" />
        <circle cx="240" cy="145" r="70" fill="url(#cloudFade)" />
        <circle cx="330" cy="125" r="85" fill="url(#cloudFade)" />
        <circle cx="420" cy="145" r="70" fill="url(#cloudFade)" />
        <circle cx="510" cy="120" r="90" fill="url(#cloudFade)" />
        <circle cx="610" cy="140" r="75" fill="url(#cloudFade)" />
        <circle cx="710" cy="130" r="85" fill="url(#cloudFade)" />
      </g>

      {/* front puffs */}
      <g filter="url(#blur10)" opacity="0.9">
        <circle cx="180" cy="160" r="38" fill="url(#cloudFade)" />
        <circle cx="260" cy="165" r="42" fill="url(#cloudFade)" />
        <circle cx="345" cy="165" r="36" fill="url(#cloudFade)" />
        <circle cx="430" cy="165" r="44" fill="url(#cloudFade)" />
        <circle cx="520" cy="165" r="38" fill="url(#cloudFade)" />
        <circle cx="600" cy="165" r="42" fill="url(#cloudFade)" />
      </g>
    </svg>
  );
}
