export interface RegionWeather {
  id: string;
  name: string; // e.g., "서울특별시", "부산광역시"
  shortName: string; // e.g., "서울", "부산"
  temperature: number; // °C
  highTemp: number;
  lowTemp: number;
  condition: "맑음" | "구름조금" | "구름많음" | "흐림" | "비" | "소나기" | "눈";
  precipitation: number; // 강수확률 %
  humidity: number; // %
  windSpeed: number; // m/s
  dustLevel: "좋음" | "보통" | "나쁨" | "매우나쁨";
  dustPm10: number; // µg/m³
  uvIndex: "낮음" | "보통" | "높음" | "매우높음";
  updatedAt: string;
}

export interface ForecastDay {
  dayName: string; // e.g., "월", "화", "수"
  dateStr: string; // e.g., "8/1"
  condition: "맑음" | "구름조금" | "구름많음" | "흐림" | "비" | "소나기" | "눈";
  highTemp: number;
  lowTemp: number;
  precipitation: number;
  icon: string;
}

export interface SatelliteInfo {
  layerType: "가시위성" | "적외위성" | "수증기" | "구름레이더";
  cloudCoverPercentage: number;
  dominantCloud: string; // e.g., "적운 (뭉게구름)"
  cloudAltitude: string; // e.g., "중층구름 (2~6km)"
  description: string;
  radarColor: string;
  simulationNote: string;
}

export interface CloudTypeGuide {
  name: string;
  nickname: string;
  altitude: string;
  shape: string;
  weatherSign: string;
  imageBg: string;
}

export interface WeatherThought {
  id: string;
  timestamp: string;
  date: string;
  name: string;
  region: string;
  weather: string;
  temp: string;
  comment: string;
  likes: number;
  emoji: string;
}
