"use client";

import React, { useState } from "react";
import { Navbar } from "@/src/components/Navbar";
import { WeatherSummaryCard } from "@/src/components/WeatherSummaryCard";
import { SatelliteCloudView } from "@/src/components/SatelliteCloudView";
import { GeminiCasterCard } from "@/src/components/GeminiCasterCard";
import { WeatherThoughtForm } from "@/src/components/WeatherThoughtForm";
import { GasSetupModal } from "@/src/components/GasSetupModal";
import { KOREA_REGIONS } from "@/src/data/regionsData";
import { RegionWeather } from "@/src/types";
import { Sparkles } from "lucide-react";

export default function Home() {
  const [selectedRegion, setSelectedRegion] = useState<RegionWeather>(
    KOREA_REGIONS[0] // 기본 서울특별시
  );
  const [isGasModalOpen, setIsGasModalOpen] = useState<boolean>(false);
  const [gasUrl, setGasUrl] = useState<string>("");

  const handleConditionOverride = (condition: RegionWeather["condition"]) => {
    setSelectedRegion({
      ...selectedRegion,
      condition,
      updatedAt: "수업 모의체험 설정됨",
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased pb-12">
      {/* Top Header Navbar */}
      <Navbar
        selectedRegion={selectedRegion}
        onSelectRegion={setSelectedRegion}
        onOpenGasModal={() => setIsGasModalOpen(true)}
        onConditionOverride={handleConditionOverride}
      />

      {/* Main App Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
        {/* Elementary Classroom Banner */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-2xl p-4 shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-3 border border-white/20">
          <div className="flex items-center gap-3">
            <span className="text-2xl animate-bounce">☀️</span>
            <div>
              <div className="text-xs font-bold text-blue-200">
                초등학교 과학과 단원 연계 학습 도구 (Next.js App Router)
              </div>
              <h2 className="text-sm sm:text-base font-black">
                우리 지역 실시간 날씨 &amp; AI 기상캐스터 구름이의 맞춤 브리핑
              </h2>
            </div>
          </div>
          <div className="flex items-center gap-2 self-start sm:self-auto text-xs font-bold bg-white/15 px-3 py-1.5 rounded-xl border border-white/20 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>선택 지역: {selectedRegion.name}</span>
          </div>
        </div>

        {/* 1. Real-Time Weather & Weekly Summary */}
        <section id="weather-summary">
          <WeatherSummaryCard weather={selectedRegion} />
        </section>

        {/* 2. Satellite Cloud Simulation */}
        <section id="satellite-cloud">
          <SatelliteCloudView weather={selectedRegion} />
        </section>

        {/* 3. Gemini AI Weather Presenter */}
        <section id="gemini-caster">
          <GeminiCasterCard weather={selectedRegion} />
        </section>

        {/* 4. Classroom Weather Thought Journal (Google Sheets GAS) */}
        <section id="weather-thought">
          <WeatherThoughtForm
            weather={selectedRegion}
            gasUrl={gasUrl}
            onOpenGasModal={() => setIsGasModalOpen(true)}
          />
        </section>
      </main>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 text-center text-xs text-slate-400 font-medium space-y-2 border-t border-slate-200 pt-6">
        <div className="flex items-center justify-center gap-1">
          <span>우리 지역 AI 날씨 기상캐스터</span>
          <span>• 초등 교실용 Next.js App Router Web App</span>
        </div>
        <p className="text-[11px] text-slate-400">
          Backend API Route (/api/gemini) • Google Gemini API • Google Apps Script (GAS) Web App
        </p>
      </footer>

      {/* Google Sheets Setup Modal */}
      <GasSetupModal
        isOpen={isGasModalOpen}
        onClose={() => setIsGasModalOpen(false)}
        gasUrl={gasUrl}
        onSaveGasUrl={setGasUrl}
      />
    </div>
  );
}
