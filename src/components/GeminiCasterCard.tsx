import React, { useState } from "react";
import {
  Sparkles,
  Bot,
  Volume2,
  VolumeX,
  Send,
  Loader2,
  AlertCircle,
  Shirt,
  Backpack,
  Activity,
  Mic,
  Copy,
  Check,
  HelpCircle,
} from "lucide-react";
import { RegionWeather, SatelliteInfo } from "../types";
import { SATELLITE_PRESETS } from "../data/regionsData";

interface GeminiCasterCardProps {
  weather: RegionWeather;
}

export const GeminiCasterCard: React.FC<GeminiCasterCardProps> = ({ weather }) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [aiOutput, setAiOutput] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [customQuestion, setCustomQuestion] = useState<string>("");
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const satelliteData: SatelliteInfo =
    SATELLITE_PRESETS[weather.condition] || SATELLITE_PRESETS["맑음"];

  const handleGenerateCasterBriefing = async (isCustom = false) => {
    setLoading(true);
    setErrorMsg(null);

    // Stop TTS if speaking
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }

    try {
      const res = await fetch("/api/gemini", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          region: weather.name,
          weather,
          satelliteStatus: satelliteData,
          promptType: isCustom ? "custom" : "standard",
          customQuestion: isCustom ? customQuestion : "",
        }),
      });

      const data = await res.json();

      if (!res.ok || data.error) {
        throw new Error(data.error || "Gemini API 응답을 받지 못했습니다.");
      }

      setAiOutput(data.result);
    } catch (err: any) {
      console.error("Gemini Caster Error:", err);
      setErrorMsg(err.message || "AI 기상캐스터 연결 오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  };

  // Text-To-Speech (TTS) Voice Read Aloud using Web Speech API
  const handleToggleSpeak = () => {
    if (!("speechSynthesis" in window)) {
      alert("현재 브라우저는 음성 읽기 기능을 지원하지 않습니다.");
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    if (!aiOutput) return;

    // Clean markdown formatting for clear speech
    const cleanSpeechText = aiOutput.replace(/[*#]/g, "");

    const utterance = new SpeechSynthesisUtterance(cleanSpeechText);
    utterance.lang = "ko-KR";
    utterance.rate = 0.95; // Slightly slower for elementary kids
    utterance.pitch = 1.1; // Cheerful friendly pitch

    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleCopy = () => {
    if (!aiOutput) return;
    navigator.clipboard.writeText(aiOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-gradient-to-br from-indigo-900 via-blue-900 to-sky-900 text-white rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden border border-indigo-700/50">
      {/* Decorative Glow Effects */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-sky-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 space-y-6">
        {/* Header with Avatar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-14 h-14 bg-gradient-to-tr from-amber-300 via-sky-300 to-indigo-300 rounded-2xl p-0.5 shadow-lg flex items-center justify-center">
                <div className="w-full h-full bg-slate-900 rounded-[14px] flex items-center justify-center text-3xl">
                  ☁️
                </div>
              </div>
              <span className="absolute -bottom-1 -right-1 bg-emerald-500 w-4 h-4 rounded-full border-2 border-indigo-950" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-amber-400 text-slate-950 text-[11px] font-black px-2.5 py-0.5 rounded-full shadow-sm">
                  Gemini AI 3.6
                </span>
                <span className="text-xs text-sky-200 font-semibold">
                  실시간 맞춤 브리핑
                </span>
              </div>
              <h2 className="text-2xl font-black tracking-tight text-white mt-0.5 flex items-center gap-2">
                Gemini AI 기상캐스터 (구름이)
              </h2>
            </div>
          </div>

          {/* Main Action Button */}
          <button
            type="button"
            onClick={() => handleGenerateCasterBriefing(false)}
            disabled={loading}
            className="bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-400 hover:from-amber-300 hover:to-yellow-300 text-slate-950 font-extrabold text-sm sm:text-base px-6 py-3.5 rounded-2xl transition shadow-lg flex items-center justify-center gap-2 border border-amber-200/50 active:scale-95 disabled:opacity-50 cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>날씨 분석중...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 fill-slate-950 animate-bounce" />
                <span>AI 기상캐스터 브리핑 받기</span>
              </>
            )}
          </button>
        </div>

        {/* Student Custom Question Box */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10 space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-sky-200">
            <HelpCircle className="w-4 h-4 text-amber-300" />
            <span>우리 학급 맞춤 질문하기 (선택 사항)</span>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={customQuestion}
              onChange={(e) => setCustomQuestion(e.target.value)}
              placeholder="예: 오늘 체육시간에 운동장에서 축구해도 되나요? / 겉옷을 꼭 입어야 하나요?"
              className="flex-1 bg-black/30 text-white placeholder-gray-400 text-xs sm:text-sm px-4 py-2.5 rounded-xl border border-white/20 focus:outline-none focus:border-amber-400"
              onKeyDown={(e) => {
                if (e.key === "Enter" && customQuestion.trim()) {
                  handleGenerateCasterBriefing(true);
                }
              }}
            />
            <button
              type="button"
              onClick={() => handleGenerateCasterBriefing(true)}
              disabled={loading || !customQuestion.trim()}
              className="bg-sky-500 hover:bg-sky-400 text-white font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition flex items-center justify-center gap-1.5 disabled:opacity-40"
            >
              <Send className="w-4 h-4" />
              <span>질문하기</span>
            </button>
          </div>
        </div>

        {/* Error Alert Display */}
        {errorMsg && (
          <div className="bg-rose-500/20 border border-rose-400 text-rose-100 p-4 rounded-2xl text-xs sm:text-sm flex items-start gap-3 animate-in fade-in">
            <AlertCircle className="w-5 h-5 text-rose-300 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <span className="font-extrabold block">AI 기상캐스터 안내 오류</span>
              <span>{errorMsg}</span>
            </div>
          </div>
        )}

        {/* Caster Output Screen */}
        {aiOutput ? (
          <div className="bg-slate-950/80 backdrop-blur-xl rounded-2xl p-5 sm:p-7 border border-white/15 space-y-5 shadow-inner animate-in fade-in slide-in-from-bottom-3">
            {/* Action Bar over output */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Mic className="w-4 h-4 text-amber-300 animate-pulse" />
                <span className="text-xs font-black text-amber-300 tracking-wider">
                  구름이 기상캐스터의 발표 방송
                </span>
              </div>

              <div className="flex items-center gap-2">
                {/* TTS Audio Voice Button */}
                <button
                  type="button"
                  onClick={handleToggleSpeak}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                    isSpeaking
                      ? "bg-rose-500 text-white animate-pulse"
                      : "bg-sky-500/30 hover:bg-sky-500/50 text-sky-200 border border-sky-400/30"
                  }`}
                  title="한국어 음성으로 읽기"
                >
                  {isSpeaking ? (
                    <>
                      <VolumeX className="w-3.5 h-3.5" />
                      <span>음성 멈춤</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3.5 h-3.5 text-amber-300" />
                      <span>목소리로 듣기</span>
                    </>
                  )}
                </button>

                {/* Copy Button */}
                <button
                  type="button"
                  onClick={handleCopy}
                  className="bg-white/10 hover:bg-white/20 text-white text-xs font-bold px-3 py-1.5 rounded-xl transition flex items-center gap-1 border border-white/10"
                  title="내용 복사하기"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">복사됨</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-gray-300" />
                      <span>복사</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Structured Formatting View */}
            <div className="text-sm sm:text-base leading-relaxed text-sky-50 space-y-4 whitespace-pre-wrap font-medium">
              {aiOutput}
            </div>
          </div>
        ) : (
          !loading && (
            <div className="bg-white/5 border border-dashed border-white/15 rounded-2xl p-8 text-center space-y-3">
              <Bot className="w-12 h-12 text-sky-300/60 mx-auto animate-pulse" />
              <div className="text-sm font-bold text-sky-100">
                버튼을 눌러 Gemini AI 기상캐스터의 초등학생 맞춤 날씨 조언을 들어보세요!
              </div>
              <p className="text-xs text-sky-300/70 max-w-md mx-auto">
                현재 기온, 강수확률, 미세먼지, 위성 구름 형태를 종합 분석하여 옷차림, 준비물, 야외활동 팁을 재미있는 말투로 알려줍니다.
              </p>
            </div>
          )
        )}
      </div>
    </div>
  );
};
