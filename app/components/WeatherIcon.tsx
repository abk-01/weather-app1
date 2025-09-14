"use client";
import Image from "next/image";

export default function WeatherIcon({ iconName, size = 80 }: { iconName: string; size?: number }) {
  if (!iconName) return null;
  const url = `https://openweathermap.org/img/wn/${iconName}@4x.png`;
  return <Image src={url} alt="Weather Icon" width={size} height={size} className="drop-shadow" />;
}
