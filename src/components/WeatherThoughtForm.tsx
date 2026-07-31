import React, { useState } from "react";
import {
  MessageSquare,
  Send,
  Sparkles,
  Heart,
  Smile,
  CheckCircle2,
  FileSpreadsheet,
  Loader2,
  AlertCircle,
  ThumbsUp,
  Award,
} from "lucide-react";
import { RegionWeather, WeatherThought } from "../types";

interface WeatherThoughtFormProps {
  weather: RegionWeather;
  gasUrl: string;
  onOpenGasModal: () => void;
}

export const WeatherThoughtForm: React.FC<WeatherThoughtFormProps> = ({
  weather,
  gasUrl,
  onOpenGasModal,
}) => {
  const [studentName, setStudentName] = useState<string>("");
  const [comment, setComment] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [statusMsg, setStatusMsg] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Classroom Live Thought Feed State
  const [thoughtList, setThoughtList] = useState<WeatherThought[]>([
    {
      id: "1",
      timestamp: new Date().toISOString(),
      date: new Date().toLocaleDateString("ko-KR"),
      name: "김민준 (5학년 2반)",
      region: weather.name,
      weather: weather.condition,
      temp: `${weather.temperature}°C`,
      comment: "오늘 구름이 뭉게뭉게 많이 떠있어서 체육시간에 그늘이 생겨 시원했어요!",
      likes: 5,
      emoji: "⛅",
    },
    {
      id: "2",
      timestamp: new Date().toISOString(),
      date: new Date().toLocaleDateString("ko-KR"),
      name: "이서연 (5학년 2반)",
      region: weather.name,
      weather: weather.condition,
      temp: `${weather.temperature}°C`,
      comment: "바람이 차가워서 얇은 긴팔을 입고 오길 정말 잘한 것 같아요 🧥",
      likes: 3,
      emoji: "🍃",
    },
  ]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) {
      setStatusMsg({ type: "error", text: "날씨 소감을 한 줄 이상 입력해 주세요!" });
      return;
    }

    setLoading(true);
    setStatusMsg(null);

    const displayName = studentName.trim() || "5학년 익명 학생";

    try {
      const res = await fetch("/api/sheets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: displayName,
          region: weather.name,
          weather,
          comment,
          gasUrl,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "저장 중 오류가 발생했습니다.");
      }

      // Add to local feed
      const newThought: WeatherThought = {
        id: Date.now().toString(),
        timestamp: new Date().toISOString(),
        date: new Date().toLocaleDateString("ko-KR"),
        name: displayName,
        region: weather.name,
        weather: weather.condition,
        temp: `${weather.temperature}°C`,
        comment: comment.trim(),
        likes: 1,
        emoji: "✨",
      };

      setThoughtList([newThought, ...thoughtList]);
      setComment("");
      setStatusMsg({
        type: "success",
        text: gasUrl
          ? "구글 시트(GAS)와 학급 게시판에 성공적으로 저장되었습니다! 🎉"
          : "학급 게시판에 저장되었습니다! (구글 시트 연동시 시트에도 자동 전송됩니다) 🎉",
      });
    } catch (err: any) {
      console.error("Sheets save error:", err);
      setStatusMsg({
        type: "error",
        text: err.message || "저장에 실패했습니다. 다시 시도해 주세요.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleLike = (id: string) => {
    setThoughtList(
      thoughtList.map((t) => (t.id === id ? { ...t, likes: t.likes + 1 } : t))
    );
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-gray-100 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-emerald-100 text-emerald-700 rounded-2xl">
            <MessageSquare className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-emerald-600 text-white font-extrabold text-[11px] px-2.5 py-0.5 rounded-full">
                Google Sheets 연동
              </span>
              <span className="text-xs text-gray-500 font-semibold">
                우리 학급 일기장
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-gray-900 mt-0.5">
              오늘 날씨 소감 한 줄 (구글 시트 저장)
            </h2>
          </div>
        </div>

        {/* GAS Connection Status Badge */}
        <button
          type="button"
          onClick={onOpenGasModal}
          className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition flex items-center gap-1.5 border ${
            gasUrl
              ? "bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100"
              : "bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100"
          }`}
        >
          <FileSpreadsheet className="w-4 h-4" />
          <span>{gasUrl ? "Google Sheets 연결됨 🟢" : "Google Sheets 연동 설정 ⚙️"}</span>
        </button>
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="space-y-4 bg-emerald-50/50 p-5 rounded-2xl border border-emerald-100">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Name Field */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              이름 또는 학번
            </label>
            <input
              type="text"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="예: 5학년 2반 김민수"
              className="w-full bg-white text-gray-900 font-medium text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-emerald-500"
            />
          </div>

          {/* Current weather summary badge */}
          <div className="sm:col-span-2 flex items-center justify-between bg-white px-4 py-2.5 rounded-xl border border-emerald-100">
            <span className="text-xs font-bold text-gray-600">
              📍 {weather.name} 오늘 관측:
            </span>
            <span className="text-xs font-extrabold text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-lg">
              {weather.condition} ({weather.temperature}°C) / 강수확률 {weather.precipitation}%
            </span>
          </div>
        </div>

        {/* Comment Field */}
        <div>
          <label className="block text-xs font-bold text-gray-700 mb-1">
            오늘 날씨 소감 한 줄 ✍️
          </label>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="오늘 날씨를 겪어본 느낌이나 기분, 입고 온 옷차림 소감을 자유롭게 써보세요!"
              className="flex-1 bg-white text-gray-900 font-medium text-xs sm:text-sm px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-emerald-500"
            />
            <button
              type="submit"
              disabled={loading || !comment.trim()}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs sm:text-sm px-6 py-3 rounded-xl transition flex items-center justify-center gap-2 shadow-md active:scale-95 disabled:opacity-50 shrink-0 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>저장중...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>소감 저장하기</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Feedback Alert */}
        {statusMsg && (
          <div
            className={`p-3.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 animate-in fade-in ${
              statusMsg.type === "success"
                ? "bg-emerald-100 text-emerald-900 border border-emerald-300"
                : "bg-rose-100 text-rose-900 border border-rose-300"
            }`}
          >
            {statusMsg.type === "success" ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            )}
            <span>{statusMsg.text}</span>
          </div>
        )}
      </form>

      {/* Classroom Feed Board */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-black text-gray-900 flex items-center gap-2">
            <span>우리 학급 소감 피드</span>
            <span className="bg-emerald-100 text-emerald-800 text-xs px-2 py-0.5 rounded-full">
              {thoughtList.length}개
            </span>
          </h3>
          <span className="text-xs font-semibold text-gray-400">
            실시간 업데이트
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {thoughtList.map((item) => (
            <div
              key={item.id}
              className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition space-y-2.5 flex flex-col justify-between"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-extrabold text-emerald-900 bg-emerald-50 px-2.5 py-0.5 rounded-md">
                    {item.name}
                  </span>
                  <span className="text-[11px] font-semibold text-gray-400">
                    {item.date}
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-gray-800 leading-relaxed">
                  "{item.comment}"
                </p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-gray-100 text-[11px]">
                <span className="text-gray-500 font-medium">
                  📍 {item.region} | {item.weather} ({item.temp})
                </span>
                <button
                  type="button"
                  onClick={() => handleLike(item.id)}
                  className="bg-gray-50 hover:bg-rose-50 text-gray-600 hover:text-rose-600 px-2.5 py-1 rounded-lg font-extrabold transition flex items-center gap-1 border border-gray-200/80 active:scale-90"
                >
                  <ThumbsUp className="w-3.5 h-3.5 text-rose-500" />
                  <span>공감 {item.likes}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
