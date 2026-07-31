import React from "react";
import {
  Sun,
  Cloud,
  CloudSun,
  CloudRain,
  CloudLightning,
  Snowflake,
  Droplets,
  Wind,
  ShieldAlert,
  Thermometer,
  CalendarDays,
  Sparkles,
} from "lucide-react";
import { RegionWeather, ForecastDay } from "../types";
import { generateWeeklyForecast } from "../data/regionsData";

interface WeatherSummaryCardProps {
  weather: RegionWeather;
}

export const WeatherSummaryCard: React.FC<WeatherSummaryCardProps> = ({ weather }) => {
  const weeklyForecast = generateWeeklyForecast(weather.temperature);

  const getWeatherIcon = (condition: string, className: string = "w-10 h-10") => {
    switch (condition) {
      case "맑음":
        return <Sun className={`${className} text-amber-500 animate-spin-slow`} />;
      case "구름조금":
        return <CloudSun className={`${className} text-sky-500`} />;
      case "구름많음":
      case "흐림":
        return <Cloud className={`${className} text-slate-400`} />;
      case "비":
        return <CloudRain className={`${className} text-blue-500`} />;
      case "소나기":
        return <CloudLightning className={`${className} text-purple-600`} />;
      case "눈":
        return <Snowflake className={`${className} text-indigo-400 animate-pulse`} />;
      default:
        return <Sun className={`${className} text-amber-500`} />;
    }
  };

  const getDustBadgeColor = (level: RegionWeather["dustLevel"]) => {
    switch (level) {
      case "좋음":
        return "bg-emerald-100 text-emerald-800 border-emerald-300";
      case "보통":
        return "bg-blue-100 text-blue-800 border-blue-300";
      case "나쁨":
        return "bg-amber-100 text-amber-800 border-amber-300";
      case "매우나쁨":
        return "bg-rose-100 text-rose-800 border-rose-300";
    }
  };

  return (
    <div className="space-y-6">
      {/* 1. Main Real-time Weather Hero Card */}
      <div className="bg-gradient-to-br from-white via-sky-50/80 to-blue-50/60 rounded-3xl p-6 sm:p-8 shadow-xl border border-sky-100 relative overflow-hidden">
        {/* Background Decorative Blur Circle */}
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-blue-200/40 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-amber-200/30 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-6">
          {/* Header Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sky-100/80 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-blue-600 text-white font-black text-xs px-2.5 py-1 rounded-lg shadow-sm">
                  실시간
                </span>
                <span className="text-xs font-semibold text-gray-500">
                  {weather.updatedAt} 업데이트
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mt-1 flex items-center gap-2">
                {weather.name}
              </h2>
            </div>

            {/* Weather status Pill */}
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-2xl shadow-sm border border-sky-100">
              {getWeatherIcon(weather.condition, "w-8 h-8")}
              <span className="text-xl font-extrabold text-gray-800">
                {weather.condition}
              </span>
            </div>
          </div>

          {/* Temperature & Main Stats */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            {/* Big Temperature Display */}
            <div className="md:col-span-5 flex items-center gap-4 bg-white/80 backdrop-blur-md p-5 rounded-2xl border border-white/80 shadow-md">
              <div className="p-3 bg-amber-50 rounded-2xl text-amber-600">
                <Thermometer className="w-10 h-10" />
              </div>
              <div>
                <div className="text-5xl sm:text-6xl font-black text-gray-900 tracking-tight">
                  {weather.temperature}
                  <span className="text-2xl sm:text-3xl font-bold text-gray-500 ml-1">°C</span>
                </div>
                <div className="text-xs font-bold text-gray-500 mt-1 flex items-center gap-2">
                  <span className="text-rose-600">▲ 최저 {weather.lowTemp}°C</span>
                  <span className="text-blue-600">▼ 최고 {weather.highTemp}°C</span>
                </div>
              </div>
            </div>

            {/* Key Metrics Grid */}
            <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {/* 강수확률 */}
              <div className="bg-white/80 backdrop-blur-md p-3.5 rounded-2xl border border-sky-100 shadow-sm flex flex-col justify-between">
                <div className="flex items-center gap-1.5 text-xs font-bold text-blue-600">
                  <Droplets className="w-4 h-4" />
                  <span>강수확률</span>
                </div>
                <div className="mt-2 text-2xl font-black text-blue-900">
                  {weather.precipitation}%
                </div>
                <div className="text-[11px] font-medium text-gray-500 mt-0.5">
                  {weather.precipitation > 50 ? "우산 필요 ☔" : "우체통 확인"}
                </div>
              </div>

              {/* 습도 */}
              <div className="bg-white/80 backdrop-blur-md p-3.5 rounded-2xl border border-sky-100 shadow-sm flex flex-col justify-between">
                <div className="flex items-center gap-1.5 text-xs font-bold text-teal-600">
                  <Droplets className="w-4 h-4" />
                  <span>습도</span>
                </div>
                <div className="mt-2 text-2xl font-black text-teal-900">
                  {weather.humidity}%
                </div>
                <div className="text-[11px] font-medium text-gray-500 mt-0.5">
                  {weather.humidity > 70 ? "꿉꿉해요 💦" : "쾌적해요 🍃"}
                </div>
              </div>

              {/* 바람 */}
              <div className="bg-white/80 backdrop-blur-md p-3.5 rounded-2xl border border-sky-100 shadow-sm flex flex-col justify-between">
                <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-600">
                  <Wind className="w-4 h-4" />
                  <span>바람</span>
                </div>
                <div className="mt-2 text-2xl font-black text-indigo-900">
                  {weather.windSpeed} <span className="text-xs font-normal">m/s</span>
                </div>
                <div className="text-[11px] font-medium text-gray-500 mt-0.5">
                  {weather.windSpeed > 4 ? "약간 강함 🌬️" : "부드러운 바람"}
                </div>
              </div>

              {/* 미세먼지 */}
              <div className="bg-white/80 backdrop-blur-md p-3.5 rounded-2xl border border-sky-100 shadow-sm flex flex-col justify-between">
                <div className="flex items-center gap-1.5 text-xs font-bold text-gray-700">
                  <ShieldAlert className="w-4 h-4 text-emerald-600" />
                  <span>미세먼지</span>
                </div>
                <div className="mt-2 flex items-center gap-1.5">
                  <span
                    className={`text-xs font-extrabold px-2 py-0.5 rounded-full border ${getDustBadgeColor(
                      weather.dustLevel
                    )}`}
                  >
                    {weather.dustLevel}
                  </span>
                </div>
                <div className="text-[11px] font-semibold text-gray-500 mt-1">
                  PM10: {weather.dustPm10} ㎍/㎥
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. 7-Day Weekly Weather Forecast Summary Cards */}
      <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100 space-y-4">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
              <CalendarDays className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-black text-gray-900">
                주간 날씨 요약 (7일간)
              </h3>
              <p className="text-xs text-gray-500 font-medium">
                우리 학교 이번 주 야외 체험 및 체육 수업 참고용
              </p>
            </div>
          </div>
          <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
            주간 예보
          </span>
        </div>

        {/* Forecast Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3">
          {weeklyForecast.map((day, idx) => (
            <div
              key={idx}
              className={`p-3.5 rounded-2xl border text-center transition hover:shadow-md flex flex-col items-center justify-between ${
                idx === 0
                  ? "bg-blue-50/90 border-blue-200 ring-2 ring-blue-400/40"
                  : "bg-gray-50/60 border-gray-100 hover:bg-white"
              }`}
            >
              <div className="space-y-1">
                <span
                  className={`text-xs font-extrabold px-2 py-0.5 rounded-md ${
                    idx === 0
                      ? "bg-blue-600 text-white"
                      : "bg-gray-200 text-gray-700"
                  }`}
                >
                  {day.dayName}
                </span>
                <div className="text-[11px] font-semibold text-gray-400">
                  {day.dateStr}
                </div>
              </div>

              {/* Icon */}
              <div className="my-2 my-auto">
                {getWeatherIcon(day.condition, "w-8 h-8 mx-auto")}
              </div>

              <div className="space-y-1 w-full">
                <div className="text-xs font-bold text-gray-800">
                  {day.condition}
                </div>
                <div className="text-[11px] font-extrabold flex items-center justify-center gap-1">
                  <span className="text-rose-500">{day.highTemp}°</span>
                  <span className="text-gray-300">/</span>
                  <span className="text-blue-500">{day.lowTemp}°</span>
                </div>
                <div className="text-[10px] font-semibold text-blue-600 bg-blue-100/60 rounded-md py-0.5">
                  💧 {day.precipitation}%
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
