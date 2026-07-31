import React, { useState, useEffect } from "react";
import { CloudSun, MapPin, Settings2, Clock, Sparkles, BookOpen } from "lucide-react";
import { KOREA_REGIONS } from "../data/regionsData";
import { RegionWeather } from "../types";

interface NavbarProps {
  selectedRegion: RegionWeather;
  onSelectRegion: (region: RegionWeather) => void;
  onOpenGasModal: () => void;
  onConditionOverride?: (condition: RegionWeather["condition"]) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  selectedRegion,
  onSelectRegion,
  onOpenGasModal,
  onConditionOverride,
}) => {
  const [timeStr, setTimeStr] = useState<string>("");
  const [dateStr, setDateStr] = useState<string>("");
  const [showSimMenu, setShowSimMenu] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setDateStr(
        now.toLocaleDateString("ko-KR", {
          year: "numeric",
          month: "long",
          day: "numeric",
          weekday: "short",
        })
      );
      setTimeStr(
        now.toLocaleTimeString("ko-KR", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-500 text-white shadow-lg sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          {/* Logo & Title */}
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2.5 rounded-2xl backdrop-blur-md border border-white/30 shadow-inner flex items-center justify-center">
              <CloudSun className="w-8 h-8 text-amber-300 animate-bounce" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-amber-400 text-blue-950 font-extrabold text-xs px-2.5 py-0.5 rounded-full shadow-sm">
                  초등 교실 맞춤 AI
                </span>
                <span className="text-xs text-sky-200 hidden sm:inline">
                  | 과학과 연계
                </span>
              </div>
              <h1 className="text-xl sm:text-2xl font-black tracking-tight drop-shadow-sm flex items-center gap-1.5">
                우리 지역 AI 날씨 기상캐스터
              </h1>
            </div>
          </div>

          {/* Region Picker & Tools */}
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-2.5 w-full md:w-auto">
            {/* Region Select */}
            <div className="relative bg-white/10 hover:bg-white/20 transition backdrop-blur-md rounded-xl p-1 border border-white/20 flex items-center gap-2 px-3">
              <MapPin className="w-4 h-4 text-sky-200 shrink-0" />
              <label htmlFor="region-select" className="sr-only">지역 선택</label>
              <select
                id="region-select"
                aria-label="지역 선택"
                value={selectedRegion.id}
                onChange={(e) => {
                  const target = KOREA_REGIONS.find((r) => r.id === e.target.value);
                  if (target) onSelectRegion(target);
                }}
                className="bg-transparent text-white font-bold text-sm focus:outline-none cursor-pointer pr-2"
              >
                {KOREA_REGIONS.map((r) => (
                  <option key={r.id} value={r.id} className="text-gray-900 bg-white font-medium">
                    📍 {r.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Time badge */}
            <div className="hidden lg:flex items-center gap-1.5 bg-black/20 px-3 py-1.5 rounded-xl text-xs font-medium border border-white/10">
              <Clock className="w-3.5 h-3.5 text-amber-300" />
              <span>{dateStr}</span>
              <span className="font-mono text-sky-200 font-bold ml-1">{timeStr}</span>
            </div>

            {/* Teacher Classroom Simulation Override dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowSimMenu(!showSimMenu)}
                className="bg-amber-400 hover:bg-amber-300 text-blue-950 font-bold text-xs px-3 py-2 rounded-xl transition flex items-center gap-1.5 shadow-md active:scale-95"
                title="수업용 날씨 체험 시뮬레이션"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>날씨 모의체험</span>
              </button>

              {showSimMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-blue-100 p-2 z-50 text-gray-800 text-xs animate-in fade-in slide-in-from-top-2">
                  <div className="px-2 py-1 font-extrabold text-blue-900 border-b border-gray-100 mb-1 flex items-center justify-between">
                    <span>수업용 날씨 변환</span>
                    <button
                      type="button"
                      onClick={() => setShowSimMenu(false)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      ✕
                    </button>
                  </div>
                  {(["맑음", "구름조금", "흐림", "비", "소나기", "눈"] as const).map((cond) => (
                    <button
                      type="button"
                      key={cond}
                      onClick={() => {
                        if (onConditionOverride) onConditionOverride(cond);
                        setShowSimMenu(false);
                      }}
                      className="w-full text-left px-2.5 py-1.5 hover:bg-blue-50 rounded-lg font-medium flex items-center justify-between transition"
                    >
                      <span>
                        {cond === "맑음" && "☀️ 맑음"}
                        {cond === "구름조금" && "⛅ 구름조금"}
                        {cond === "흐림" && "☁️ 흐림"}
                        {cond === "비" && "🌧️ 비"}
                        {cond === "소나기" && "🌩️ 소나기"}
                        {cond === "눈" && "❄️ 눈"}
                      </span>
                      {selectedRegion.condition === cond && (
                        <span className="text-blue-600 font-bold text-[10px]">선택됨</span>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* GAS Setup Button */}
            <button
              type="button"
              onClick={onOpenGasModal}
              className="bg-white/10 hover:bg-white/20 text-white font-bold text-xs px-3 py-2 rounded-xl transition flex items-center gap-1.5 border border-white/20 shadow-sm"
              title="구글 시트(GAS) 연동 설정"
            >
              <Settings2 className="w-3.5 h-3.5 text-sky-200" />
              <span className="hidden sm:inline">구글시트 연동</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
