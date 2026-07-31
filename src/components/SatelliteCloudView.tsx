import React, { useState } from "react";
import {
  Globe,
  Layers,
  CloudRain,
  Info,
  Sparkles,
  Eye,
  BookOpen,
  Compass,
} from "lucide-react";
import { RegionWeather, SatelliteInfo } from "../types";
import { SATELLITE_PRESETS, CLOUD_GUIDE_LIST } from "../data/regionsData";

interface SatelliteCloudViewProps {
  weather: RegionWeather;
}

export const SatelliteCloudView: React.FC<SatelliteCloudViewProps> = ({ weather }) => {
  const [activeLayer, setActiveLayer] = useState<
    "가시위성" | "적외위성" | "수증기" | "구름레이더"
  >("가시위성");

  const [selectedCloudGuide, setSelectedCloudGuide] = useState<string | null>(null);

  const satelliteData: SatelliteInfo =
    SATELLITE_PRESETS[weather.condition] || SATELLITE_PRESETS["맑음"];

  // Helper to draw simulated radar/cloud density on map canvas
  const getCloudOverlayOpacity = () => {
    switch (weather.condition) {
      case "맑음":
        return 0.15;
      case "구름조금":
        return 0.35;
      case "구름많음":
        return 0.6;
      case "흐림":
        return 0.8;
      case "비":
      case "소나기":
      case "눈":
        return 0.95;
      default:
        return 0.3;
    }
  };

  const getLayerFilter = () => {
    switch (activeLayer) {
      case "가시위성":
        return "brightness(1) contrast(1.1)";
      case "적외위성":
        return "hue-rotate(180deg) invert(0.8) contrast(1.4)";
      case "수증기":
        return "hue-rotate(240deg) brightness(1.2) saturate(1.5)";
      case "구름레이더":
        return "saturate(2) contrast(1.5)";
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-gray-100 space-y-6">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-sky-100 text-sky-700 rounded-2xl">
            <Globe className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-sky-600 text-white font-extrabold text-[11px] px-2 py-0.5 rounded-full">
                위성 시뮬레이션
              </span>
              <span className="text-xs text-gray-500 font-semibold">
                기상위성 영상 분석
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-gray-900 mt-0.5">
              위성 구름 사진 시뮬레이션 영역
            </h2>
          </div>
        </div>

        {/* Layer Selector Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 bg-gray-100 p-1.5 rounded-2xl border border-gray-200">
          {(
            ["가시위성", "적외위성", "수증기", "구름레이더"] as const
          ).map((layer) => (
            <button
              type="button"
              key={layer}
              onClick={() => setActiveLayer(layer)}
              className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition ${
                activeLayer === layer
                  ? "bg-sky-600 text-white shadow-sm"
                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-200/60"
              }`}
            >
              {layer}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: Interactive Satellite Radar Map + Cloud Status Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Satellite Map Visualizer (Simulation Canvas / Graphic) */}
        <div className="lg:col-span-7 bg-slate-950 rounded-2xl p-4 relative overflow-hidden flex flex-col justify-between border border-slate-800 shadow-inner min-h-[340px]">
          {/* Top Bar over map */}
          <div className="relative z-20 flex items-center justify-between text-xs text-white/90 bg-black/40 backdrop-blur-md px-3.5 py-2 rounded-xl border border-white/10">
            <div className="flex items-center gap-2 font-mono font-bold">
              <Compass className="w-4 h-4 text-sky-400 animate-spin-slow" />
              <span>GEO-KOMPSAT-2A | 한반도 영역</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="font-semibold text-sky-300">{activeLayer} 모드</span>
            </div>
          </div>

          {/* Simulated Satellite Map Graphic */}
          <div
            className="absolute inset-0 z-10 flex items-center justify-center transition-all duration-700 pointer-events-none"
            style={{ filter: getLayerFilter() }}
          >
            {/* Korea Map SVG Contour Simulation */}
            <svg
              viewBox="0 0 500 500"
              className="w-full h-full opacity-40 text-sky-400 stroke-current fill-sky-950/30"
              strokeWidth="2"
            >
              {/* Simplified Korea Peninsula Outline */}
              <path d="M 220 80 Q 240 100 250 140 T 260 220 T 240 300 T 210 380 Q 180 370 170 320 T 190 240 T 180 160 Z" />
              {/* Jeju Island */}
              <ellipse cx="180" cy="420" rx="18" ry="8" />
              {/* Ulleungdo */}
              <circle cx="310" cy="230" r="5" />
            </svg>

            {/* Dynamic Simulated Cloud Overlay Blobs */}
            <div
              className="absolute inset-0 transition-opacity duration-700"
              style={{ opacity: getCloudOverlayOpacity() }}
            >
              {/* Cloud Layer 1 */}
              <div className="absolute top-1/4 left-1/3 w-56 h-56 bg-white/70 rounded-full blur-2xl animate-pulse" />
              {/* Cloud Layer 2 */}
              <div
                className={`absolute top-1/2 left-1/4 w-64 h-64 rounded-full blur-3xl ${
                  weather.condition === "비" || weather.condition === "소나기"
                    ? "bg-blue-600/60"
                    : "bg-gray-200/80"
                }`}
              />
              {/* Cloud Layer 3 */}
              <div className="absolute bottom-1/3 right-1/4 w-48 h-48 bg-sky-200/60 rounded-full blur-2xl" />
            </div>
          </div>

          {/* Center Map Target Marker for Selected Region */}
          <div className="relative z-20 my-auto text-center pointer-events-none">
            <div className="inline-flex flex-col items-center gap-1 bg-black/60 backdrop-blur-md px-4 py-2 rounded-2xl border border-sky-400/30 shadow-lg">
              <span className="text-amber-300 font-extrabold text-sm flex items-center gap-1">
                📍 {weather.name} 관측 지점
              </span>
              <span className="text-white text-xs font-medium">
                구름량 {satelliteData.cloudCoverPercentage}% | {satelliteData.dominantCloud}
              </span>
            </div>
          </div>

          {/* Bottom Satellite Info Legend */}
          <div className="relative z-20 flex flex-wrap items-center justify-between text-[11px] text-gray-300 bg-black/60 backdrop-blur-md p-3 rounded-xl border border-white/10 gap-2">
            <div className="flex items-center gap-3">
              <span className="font-bold text-sky-300">구름 고도:</span>
              <span>{satelliteData.cloudAltitude}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-amber-300">위성 분류:</span>
              <span className="bg-sky-900/80 text-sky-200 px-2 py-0.5 rounded-md font-mono">
                {activeLayer}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Cloud Feature & Scientific Explanation Panel */}
        <div className="lg:col-span-5 bg-gradient-to-br from-sky-50/70 to-blue-50/40 p-5 rounded-2xl border border-sky-100 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="p-1.5 bg-blue-600 text-white rounded-lg">
                <Info className="w-4 h-4" />
              </span>
              <h3 className="text-lg font-black text-gray-900">
                위성 구름 상태 및 특징
              </h3>
            </div>

            {/* Dominant Cloud Badge & Specs */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-sky-100 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-gray-500">주요 관측 구름</span>
                <span className="bg-blue-100 text-blue-800 font-black text-xs px-2.5 py-0.5 rounded-full">
                  {satelliteData.dominantCloud}
                </span>
              </div>
              <p className="text-sm font-semibold text-gray-800 leading-relaxed">
                {satelliteData.description}
              </p>
            </div>

            {/* Cloud Cover Bar */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-sky-100 space-y-2">
              <div className="flex justify-between items-center text-xs font-bold">
                <span className="text-gray-600">위성 관측 전체 구름량</span>
                <span className="text-blue-600 font-extrabold">
                  {satelliteData.cloudCoverPercentage}%
                </span>
              </div>
              <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden p-0.5">
                <div
                  className="h-full bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-600 rounded-full transition-all duration-700"
                  style={{ width: `${satelliteData.cloudCoverPercentage}%` }}
                />
              </div>
            </div>

            {/* Educational Simulation Note for Students */}
            <div className="bg-amber-50 p-3.5 rounded-xl border border-amber-200/80 flex items-start gap-2 text-xs text-amber-900">
              <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-extrabold block text-amber-950 mb-0.5">
                  💡 초등 과학 교실 포인트
                </span>
                {satelliteData.simulationNote}
              </div>
            </div>
          </div>

          <div className="text-[11px] text-gray-500 font-medium text-right">
            * 천리안위성 2A호(GK2A) 가상 데이터 기반
          </div>
        </div>
      </div>

      {/* 3. Educational Cloud Type Flashcards (초등 과학 5학년 구름 학습 연계) */}
      <div className="bg-gradient-to-r from-blue-50 via-indigo-50/50 to-sky-50 rounded-2xl p-5 border border-sky-100 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-indigo-600" />
            <h3 className="text-base sm:text-lg font-black text-gray-900">
              초등 과학 교실: 구름 종류 한눈에 보기
            </h3>
          </div>
          <span className="text-xs font-bold text-gray-500">
            카드 클릭시 상세 탐구
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {CLOUD_GUIDE_LIST.map((cloud) => (
            <button
              type="button"
              key={cloud.name}
              onClick={() =>
                setSelectedCloudGuide(
                  selectedCloudGuide === cloud.name ? null : cloud.name
                )
              }
              className={`p-3 rounded-2xl text-left border transition-all duration-200 ${
                selectedCloudGuide === cloud.name
                  ? "bg-white border-blue-500 ring-2 ring-blue-400/40 shadow-md"
                  : "bg-white/80 border-gray-200/80 hover:bg-white hover:shadow-sm"
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-black text-sm text-gray-900">
                  {cloud.name}
                </span>
                <span className="text-[10px] font-extrabold bg-indigo-100 text-indigo-800 px-1.5 py-0.5 rounded">
                  {cloud.nickname.split("/")[0]}
                </span>
              </div>
              <div className="text-[11px] font-semibold text-gray-600 line-clamp-1 mb-1">
                {cloud.altitude}
              </div>
              <div className="text-[10px] text-gray-500 leading-tight line-clamp-2">
                {cloud.shape}
              </div>
            </button>
          ))}
        </div>

        {/* Selected Cloud Modal/Detail View */}
        {selectedCloudGuide && (
          <div className="bg-white p-4 rounded-xl border border-indigo-200 shadow-md animate-in fade-in slide-in-from-bottom-2">
            {(() => {
              const guide = CLOUD_GUIDE_LIST.find(
                (c) => c.name === selectedCloudGuide
              );
              if (!guide) return null;
              return (
                <div className="space-y-2">
                  <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-black text-blue-900">
                        ☁️ {guide.name} ({guide.nickname})
                      </span>
                      <span className="bg-blue-100 text-blue-800 text-xs font-bold px-2 py-0.5 rounded-full">
                        {guide.altitude}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedCloudGuide(null)}
                      className="text-xs font-bold text-gray-400 hover:text-gray-600"
                    >
                      닫기 ✕
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-gray-700">
                    <div>
                      <span className="font-extrabold text-gray-900 block">
                        🔍 모양 및 특징:
                      </span>
                      {guide.shape}
                    </div>
                    <div>
                      <span className="font-extrabold text-blue-900 block">
                        🌦️ 예보하는 날씨:
                      </span>
                      {guide.weatherSign}
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        )}
      </div>
    </div>
  );
};
