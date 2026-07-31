import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { name, region, weather, comment, gasUrl } = await req.json();

    if (!comment || !comment.trim()) {
      return NextResponse.json(
        { error: "소감을 입력해 주세요." },
        { status: 400 }
      );
    }

    const payload = {
      timestamp: new Date().toISOString(),
      date: new Date().toLocaleDateString("ko-KR"),
      name: name || "익명 학생",
      region: region || "우리 지역",
      weather: weather?.condition || "맑음",
      temp: `${weather?.temperature || "20"}°C`,
      comment: comment.trim(),
    };

    if (gasUrl && gasUrl.startsWith("http")) {
      try {
        await fetch(gasUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      } catch (gasErr) {
        console.error("Failed to forward to GAS Web App:", gasErr);
      }
    }

    return NextResponse.json({
      success: true,
      message: "오늘 날씨 소감이 성공적으로 저장되었습니다!",
      savedData: payload,
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: `저장 중 오류 발생: ${err.message || "서버 오류"}` },
      { status: 500 }
    );
  }
}
