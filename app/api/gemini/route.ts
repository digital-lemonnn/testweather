import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
      return NextResponse.json(
        {
          error:
            "GEMINI_API_KEY가 설정되지 않았습니다. 환경 변수 GEMINI_API_KEY를 등록해 주세요.",
        },
        { status: 400 }
      );
    }

    const body = await req.json();
    const { region, weather, satelliteStatus, promptType, customQuestion } = body;

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });

    const systemInstruction = `너는 초등학교 교실에서 아이들에게 날씨를 쉽고 재미있게 전해주는 친절한 'AI 기상캐스터 (구름이 선생님)'야!
초등학생 눈높이에 맞춰 상냥하고 신나는 말투(~해요, ~랍니다!, ~해봐요!)로 말해야 해.
반드시 한국어로 답변하고, 아래 4가지 항목을 이모지와 함께 명확히 구분하여 작성해 줘.

[출력 양식]
1. 👕 **추천 옷차림**: (오늘 날씨와 기온에 딱 맞는 옷차림 설명)
2. 🎒 **추천 준비물**: (우산, 텀블러, 마스크, 선크림 등 필요한 물품)
3. ⚽ **야외활동 조언**: (체육시간, 쉬는시간 운동장 이용 및 건강 안전 조언)
4. 🎤 **오늘의 기상캐스터 한마디**: (학생들에게 전하는 재미있고 활기찬 한 줄 응원)`;

    let userPrompt = `지역: ${region || "우리 지역"}
현재 날씨: ${weather?.condition || "맑음"}, 기온: ${weather?.temperature || "20"}°C, 강수확률: ${weather?.precipitation || "10"}%, 미세먼지: ${weather?.dustLevel || "좋음"}
위성 구름 상태: ${satelliteStatus?.description || "구름량이 적고 양호함"} (구름 종류: ${satelliteStatus?.dominantCloud || "적운"})`;

    if (promptType === "custom" && customQuestion) {
      userPrompt += `\n학생 질문: "${customQuestion}"`;
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: userPrompt,
      config: {
        systemInstruction,
        temperature: 0.8,
      },
    });

    const resultText =
      response.text || "AI 기상캐스터 답변 생성 중 오류가 발생했습니다.";
    return NextResponse.json({ result: resultText });
  } catch (err: any) {
    console.error("Gemini API Error:", err);
    return NextResponse.json(
      {
        error: `Gemini API 호출 오류: ${
          err.message || "알 수 없는 에러가 발생했습니다."
        }`,
      },
      { status: 500 }
    );
  }
}
