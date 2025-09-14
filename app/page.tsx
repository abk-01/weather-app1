"use client";

import { useState } from "react";
import CityCard from "./components/CityCard";
import PreviewCard from "./components/PreviewCard";
import { MdSearch } from "react-icons/md";
import { MdCloud } from "react-icons/md";

// --- constants must be before the component ---
const defaultCityIds: number[] = [
  1248991, // Colombo
  1850147, // Tokyo
  2644210, // Liverpool
  2988507, // Paris
  2147714, // Sydney
  4930956, // Boston
  1796236, // Shanghai
  3143244, // Oslo
];

const colorCycle = [
  "from-sky-500 to-sky-600",
  "from-violet-500 to-fuchsia-500",
  "from-emerald-500 to-green-600",
  "from-amber-500 to-orange-500",
  "from-rose-500 to-red-500",
  "from-cyan-500 to-blue-500",
];

export default function Home() {

  // Weather UI state
  const [cityQuery, setCityQuery] = useState("");
  const [cities, setCities] = useState<number[]>(defaultCityIds);
  const [selectedCity, setSelectedCity] = useState<{ id: number; gradient: string } | null>(null);

  async function handleAddCity(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const q = cityQuery.trim();
    if (!q) return;

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          q
        )}&appid=2726bcc1e7adc542b9032ea15051c552&units=metric`
      );
      if (!res.ok) throw new Error("City lookup failed");
      const data = await res.json();
      const id = data.id as number;
      setCities((prev) => (prev.includes(id) ? prev : [id, ...prev]));
      setCityQuery("");
    } catch {
      alert("City not found or API error.");
    }
  }

  return (
    <div className="relative min-h-screen text-white overflow-hidden">
      {/* SKY GRADIENT */}
      <div className="absolute inset-0 -z-20 bg-gradient-to-b from-[#153B88] to-[#0F172A]" />

      {/* MID-SKY CLOUD BLOBS */}
      <svg
        className="absolute inset-x-0 top-0 -z-10 w-[160%] max-w-none translate-x-[-20%] h-[55vh]"
        viewBox="0 0 1600 600"
        aria-hidden
      >
        <circle cx="180" cy="290" r="140" fill="#2A4A8E" fillOpacity="0.40" />
        <circle cx="420" cy="250" r="170" fill="#2A4A8E" fillOpacity="0.35" />
        <circle cx="730" cy="220" r="210" fill="#2A4A8E" fillOpacity="0.30" />
        <circle cx="1050" cy="260" r="180" fill="#2A4A8E" fillOpacity="0.35" />
        <circle cx="1320" cy="280" r="160" fill="#2A4A8E" fillOpacity="0.40" />
        <circle cx="300" cy="330" r="160" fill="#203E7C" fillOpacity="0.35" />
        <circle cx="580" cy="320" r="150" fill="#203E7C" fillOpacity="0.33" />
        <circle cx="890" cy="300" r="180" fill="#203E7C" fillOpacity="0.32" />
        <circle cx="1180" cy="330" r="170" fill="#203E7C" fillOpacity="0.34" />
      </svg>

      {/* HORIZON CLOUDS */}
      <svg
        className="absolute bottom-0 left-1/2 -translate-x-1/2 -z-10 w-full max-w-none"
        viewBox="0 0 1600 260"
        height="260"
        aria-hidden
      >
        <g fill="#1F2B48">
          <circle cx="70" cy="220" r="100" />
          <circle cx="180" cy="215" r="120" />
          <circle cx="330" cy="220" r="110" />
          <circle cx="470" cy="210" r="130" />
          <circle cx="650" cy="225" r="120" />
          <circle cx="820" cy="215" r="140" />
          <circle cx="1010" cy="220" r="120" />
          <circle cx="1180" cy="210" r="140" />
          <circle cx="1360" cy="220" r="120" />
          <rect x="0" y="220" width="1600" height="60" />
        </g>
        <g fill="#161B24">
          <circle cx="0" cy="240" r="80" />
          <circle cx="120" cy="240" r="110" />
          <circle cx="260" cy="235" r="95" />
          <circle cx="390" cy="238" r="120" />
          <circle cx="560" cy="240" r="110" />
          <circle cx="720" cy="238" r="130" />
          <circle cx="900" cy="242" r="115" />
          <circle cx="1060" cy="238" r="135" />
          <circle cx="1240" cy="240" r="115" />
          <circle cx="1400" cy="242" r="135" />
          <rect x="0" y="240" width="1600" height="60" />
        </g>
      </svg>

      {/* GROUND STRIP */}
      <div className="absolute bottom-0 inset-x-0 h-28 -z-10 bg-[#141922]" />

      {/* HEADER */}
      <header className="relative z-10 pt-10 pb-12 text-center">
        <h1 className="text-3xl font-semibold mb-6 tracking-wide inline-flex items-center gap-3">
          <MdCloud className="text-white/90" aria-hidden="true" size={30} />
          Weather App
        </h1>
        <form
          onSubmit={handleAddCity}
          className="mx-auto flex w-full max-w-xl rounded-md overflow-hidden shadow-lg"
        >
          <input
            value={cityQuery}
            onChange={(e) => setCityQuery(e.target.value)}
            placeholder="Enter a city"
            className="flex-1 bg-white/10 backdrop-blur placeholder-white/70 px-4 py-3 outline-none"
          />
          <button
            type="submit"
            className="bg-white text-slate-900 px-4 flex items-center gap-2"
            title="Add City"
          >
            <MdSearch />
            Add
          </button>
        </form>
      </header>

      {/* CARDS */}
      <main className="relative z-10 max-w-6xl mx-auto px-4 pb-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {cities.map((id, i) => (
          <CityCard
            key={id}
            cityId={id}
            gradient={colorCycle[i % colorCycle.length]}
            onRemove={() => setCities((prev) => prev.filter((x) => x !== id))}
            onClick={() => setSelectedCity({ id, gradient: colorCycle[i % colorCycle.length] })}
          />
        ))}
      </main>

      {/* PREVIEW CARD */}
      {selectedCity && (
        <PreviewCard
          cityId={selectedCity.id}
          gradient={selectedCity.gradient}
          onClose={() => setSelectedCity(null)}
        />
      )}
    </div>
  );
}
