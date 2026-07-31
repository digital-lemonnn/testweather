import React, { useState } from "react";
import { FileSpreadsheet, Copy, Check, ExternalLink, X, HelpCircle, Code } from "lucide-react";

interface GasSetupModalProps {
  isOpen: boolean;
  onClose: () => void;
  gasUrl: string;
  onSaveGasUrl: (url: string) => void;
}

export const GasSetupModal: React.FC<GasSetupModalProps> = ({
  isOpen,
  onClose,
  gasUrl,
  onSaveGasUrl,
}) => {
  const [inputUrl, setInputUrl] = useState<string>(gasUrl);
  const [copiedCode, setCopiedCode] = useState<boolean>(false);

  if (!isOpen) return null;

  const gasCodeSnippet = `// ==========================================
// 우리 지역 AI 날씨 기상캐스터 - 구글 시트 저장 연동 코드
// ==========================================
function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // 첫번째 줄 헤더 자동 생성
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["등록시각", "날짜", "이름/학번", "지역", "날씨", "기온", "소감 한 줄"]);
    }
    
    var data = JSON.parse(e.postData.contents);
    sheet.appendRow([
      data.timestamp || new Date().toISOString(),
      data.date || "",
      data.name || "익명",
      data.region || "",
      data.weather || "",
      data.temp || "",
      data.comment || ""
    ]);
    
    return ContentService.createTextOutput(JSON.stringify({ result: "success" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ result: "error", message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
`;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(gasCodeSnippet);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleSave = () => {
    onSaveGasUrl(inputUrl.trim());
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-gray-100 space-y-6 relative animate-in fade-in zoom-in-95">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3">
          <div className="p-3 bg-emerald-100 text-emerald-700 rounded-2xl">
            <FileSpreadsheet className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-gray-900">
              Google Sheets (GAS Web App) 연동 설정
            </h2>
            <p className="text-xs text-gray-500 font-medium">
              학생들의 날씨 소감을 선생님의 구글 스프레드시트에 자동 수집합니다.
            </p>
          </div>
        </div>

        {/* Input Field */}
        <div className="space-y-2">
          <label className="block text-xs font-extrabold text-gray-800">
            구글 앱스스크립트(GAS) Web App URL 주소
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={inputUrl}
              onChange={(e) => setInputUrl(e.target.value)}
              placeholder="https://script.google.com/macros/s/AKfycbx.../exec"
              className="flex-1 bg-gray-50 text-xs sm:text-sm text-gray-900 font-mono px-3.5 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:border-emerald-500"
            />
            <button
              type="button"
              onClick={handleSave}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs sm:text-sm px-5 py-2.5 rounded-xl transition shadow-md active:scale-95"
            >
              저장하기
            </button>
          </div>
        </div>

        {/* Step-by-Step Teacher Setup Guide */}
        <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black text-gray-900 flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4 text-emerald-600" />
              선생님을 위한 3분 구글 시트 연동 방법
            </span>
            <button
              type="button"
              onClick={handleCopyCode}
              className="bg-white hover:bg-gray-100 text-gray-800 text-[11px] font-bold px-2.5 py-1 rounded-lg transition border border-gray-300 flex items-center gap-1"
            >
              {copiedCode ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-600">코드 복사됨</span>
                </>
              ) : (
                <>
                  <Code className="w-3.5 h-3.5 text-blue-600" />
                  <span>GAS 코드 복사</span>
                </>
              )}
            </button>
          </div>

          <ol className="text-xs text-gray-700 space-y-1.5 list-decimal list-inside font-medium leading-relaxed">
            <li>
              구글 드라이브에서 새 <strong className="text-emerald-700">스프레드시트</strong>를 만듭니다.
            </li>
            <li>
              메뉴에서 <strong className="text-emerald-700">확장 프로그램 &gt; Apps Script</strong>를 클릭합니다.
            </li>
            <li>
              위의 <strong className="text-blue-700">[GAS 코드 복사]</strong> 버튼을 눌러 스크립트 편집기에 붙여넣고 저장(Ctrl+S)합니다.
            </li>
            <li>
              우측 상단 <strong className="text-emerald-700">[배포] &gt; [새 배포]</strong> 클릭 후, 액세스 권한을 <strong className="text-rose-600">"모든 사용자(Anyone)"</strong>로 설정하고 배포합니다.
            </li>
            <li>
              생성된 <strong className="text-emerald-700">웹 앱 URL</strong>을 위 입력창에 붙여넣고 [저장하기]를 누르면 끝!
            </li>
          </ol>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-2 pt-2 border-t border-gray-100">
          <button
            type="button"
            onClick={onClose}
            className="bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-extrabold px-5 py-2.5 rounded-xl transition"
          >
            닫기
          </button>
        </div>
      </div>
    </div>
  );
};
