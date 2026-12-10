"use client";
import { useState, useEffect } from "react";
import { questionBank, results, introSubtitles, Question } from "./mbtiData";

type MbtiLetter = "E" | "I" | "S" | "N" | "T" | "F" | "J" | "P";

function getRandom20Questions(): Question[] {
  const dimensions: Array<"EI" | "SN" | "TF" | "JP"> = ["EI", "SN", "TF", "JP"];
  let selected: Question[] = [];

  dimensions.forEach((dim) => {
    const pool = questionBank.filter((q) => q.dimension === dim);
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    selected = [...selected, ...shuffled.slice(0, 5)];
  });

  return selected.sort(() => Math.random() - 0.5);
}

function getRandomSubtitle(): string {
  const idx = Math.floor(Math.random() * introSubtitles.length);
  return introSubtitles[idx];
}

export default function Home() {
  const [activeQuestions, setActiveQuestions] = useState<Question[]>([]);
  const [subtitle, setSubtitle] = useState<string>(introSubtitles[0]);
  const [step, setStep] = useState<number>(0);
  const [scores, setScores] = useState<Record<MbtiLetter, number>>({
    E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0,
  });
  const [sharedResult, setSharedResult] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    setActiveQuestions(getRandom20Questions());
    setSubtitle(getRandomSubtitle());

    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const resParam = params.get("result")?.toUpperCase();
      if (resParam && results[resParam]) {
        setSharedResult(resParam);
        setStep(21);
      }
    }
  }, []);

  const handleAnswer = (type: string) => {
    const letter = type as MbtiLetter;
    setScores((prev) => ({ ...prev, [letter]: prev[letter] + 1 }));
    setStep((prev) => prev + 1);
  };

  const getMbtiResult = () => {
    if (sharedResult) return sharedResult;
    const ei = scores.E >= scores.I ? "E" : "I";
    const sn = scores.S >= scores.N ? "S" : "N";
    const tf = scores.T >= scores.F ? "T" : "F";
    const jp = scores.J >= scores.P ? "J" : "P";
    return `${ei}${sn}${tf}${jp}`;
  };

  const resetTest = () => {
    setScores({ E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 });
    setActiveQuestions(getRandom20Questions());
    setSubtitle(getRandomSubtitle());
    setSharedResult(null);
    setCopied(false);
    setStep(0);
    if (typeof window !== "undefined") {
      window.history.replaceState({}, "", window.location.pathname);
    }
  };

  const copyShareLink = (type: string) => {
    if (typeof window !== "undefined") {
      const url = `${window.location.origin}${window.location.pathname}?result=${type}`;
      navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const totalQ = activeQuestions.length || 20;
  const finalType = step > totalQ ? getMbtiResult() : null;
  const progress = step > 0 && step <= totalQ ? (step / totalQ) * 100 : 0;

  return (
    <main
      style={{
        background: "radial-gradient(circle at top, #1e1b4b 0%, #0f172a 55%, #020617 100%)",
      }}
      className="min-h-[100dvh] flex flex-col items-center justify-between px-4 py-6 select-none relative overflow-hidden"
    >
      {/* 상단 캠핑 전구 감성 데코 (홈 화면) */}
      {step === 0 && (
        <div className="w-full max-w-md flex justify-around items-center opacity-85 pointer-events-none mb-2">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-300 shadow-[0_0_12px_#fcd34d]" />
          <span className="w-2 h-2 rounded-full bg-amber-200 shadow-[0_0_10px_#fde68a]" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-300 shadow-[0_0_12px_#fcd34d]" />
          <span className="w-2 h-2 rounded-full bg-amber-200 shadow-[0_0_10px_#fde68a]" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-300 shadow-[0_0_12px_#fcd34d]" />
        </div>
      )}

      {/* 1. 시작 화면 (시안 구도 + 시인성 100% 확보) */}
      {step === 0 && (
        <div className="w-full max-w-md my-auto flex flex-col items-center text-center px-2 py-2">
          <span className="inline-block px-4 py-1 bg-indigo-200 text-indigo-950 text-xs font-black rounded-full mb-3.5 shadow-md tracking-tight">
            요놈스 전용
          </span>

          <h1
            style={{ color: "#ffffff" }}
            className="text-[21px] sm:text-[24px] font-black leading-tight break-keep drop-shadow"
          >
            나원주형이 술먹다 부탁해서 만든
          </h1>
          <div
            style={{ color: "#fbbf24" }}
            className="text-[32px] sm:text-[38px] font-black tracking-tight mb-5 drop-shadow-[0_2px_10px_rgba(251,191,36,0.35)] flex items-center justify-center gap-1.5"
          >
            <span>MBTI 테스트</span>
            <span className="text-3xl sm:text-4xl">🍻</span>
          </div>

          {/* 중앙 원주형 캐리커처 카드 + 말풍선 */}
          <div className="relative mb-7 flex flex-col items-center">
            <div className="absolute -inset-2 bg-amber-400/20 rounded-[2.2rem] blur-xl pointer-events-none" />

            <div className="relative w-52 h-52 sm:w-60 sm:h-60 rounded-[2rem] overflow-hidden border-[4px] border-white shadow-2xl bg-indigo-950">
              <img
                src="/icon.png"
                alt="나원주 캐리커처"
                style={{ transform: "scale(1.42) translateY(4%)" }}
                className="w-full h-full object-cover"
              />
            </div>

            {/* 하단 말풍선 */}
            <div
              style={{ backgroundColor: "#ffffff", color: "#0f172a" }}
              className="relative -mt-4 z-10 px-4 py-2 rounded-full shadow-lg border-2 border-indigo-950/20 text-xs sm:text-[13px] font-extrabold flex items-center gap-1"
            >
              <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[8px] border-b-white" />
              <span>어제까진 금주, 오늘부턴 요놈스! 🍻</span>
            </div>
          </div>

          {/* 랜덤 위트 서브 문구 */}
          <p
            style={{ color: "#e2e8f0" }}
            className="text-sm sm:text-[15px] mb-6 leading-relaxed break-keep whitespace-pre-line min-h-[48px] flex items-center justify-center font-medium"
          >
            {subtitle}
          </p>

          <button
            onClick={() => setStep(1)}
            style={{ backgroundColor: "#4f46e5", color: "#ffffff" }}
            className="w-full py-4 hover:opacity-95 active:scale-[0.98] font-black rounded-2xl shadow-[0_8px_25px_rgba(79,70,229,0.5)] border border-indigo-300/30 transition cursor-pointer text-base sm:text-lg"
          >
            테스트 시작하기 🍻
          </button>

          <p style={{ color: "#94a3b8" }} className="mt-3 text-[11px]">
            총 {questionBank.length}개 실화 문항 중 20문항 랜덤 출제
          </p>
        </div>
      )}

      {/* 2. 질문 진행 화면 */}
      {step > 0 && step <= totalQ && activeQuestions[step - 1] && (
        <div className="w-full max-w-md my-auto bg-white rounded-3xl shadow-2xl p-6 sm:p-8 text-center relative overflow-hidden">
          <div className="w-full bg-slate-100 h-2 rounded-full mb-4 overflow-hidden">
            <div
              className="bg-indigo-600 h-full transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex justify-between items-center text-xs font-bold mb-4">
            <span className="text-indigo-600 tracking-wider">
              Q{step}. ({step} / {totalQ})
            </span>
            <span className="text-slate-400 font-medium">
              요놈스 실화 기반
            </span>
          </div>

          <h2 className="text-[15.5px] sm:text-[17.5px] font-bold text-slate-800 mb-6 min-h-[112px] flex items-center justify-center leading-relaxed break-keep bg-slate-50/80 p-4 rounded-2xl border border-slate-100">
            {activeQuestions[step - 1].question}
          </h2>

          <div className="space-y-3">
            {activeQuestions[step - 1].options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswer(option.type)}
                className="w-full p-4 text-left border-2 border-slate-200 active:border-indigo-600 active:bg-indigo-50 sm:hover:border-indigo-500 sm:hover:bg-indigo-50/70 active:scale-[0.99] rounded-2xl transition text-slate-700 font-semibold text-[14px] sm:text-[15px] leading-snug break-keep cursor-pointer touch-manipulation"
              >
                {option.text}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 3. 결과 화면 (16인 위인 캐리커처 + 유머 분석) */}
      {step > totalQ && finalType && results[finalType] && (
        <div className="w-full max-w-md my-auto bg-white rounded-3xl shadow-2xl p-6 sm:p-8 text-center relative overflow-hidden">
          <div className="py-1">
            <span className="inline-block px-3 py-1 bg-amber-100 text-amber-800 text-xs font-extrabold rounded-full mb-2">
              당신과 영혼이 닮은 인물 · {results[finalType].figure}
            </span>

            <div className="my-3 flex justify-center">
              <div className="w-40 h-48 sm:w-44 sm:h-52 rounded-2xl overflow-hidden border-2 border-slate-200 shadow-md bg-amber-50/40">
                <img
                  src={results[finalType].image}
                  alt={results[finalType].figure}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <h1 className="text-3xl sm:text-4xl font-black text-indigo-600 tracking-tight mb-1">
              {finalType}
            </h1>
            <h2 className="text-base sm:text-lg font-extrabold text-slate-800 mb-3.5 break-keep leading-snug">
              "{results[finalType].nickname}"
            </h2>

            <div className="bg-slate-50 border border-slate-100 p-4 rounded-2xl mb-4 text-left text-[13.5px] sm:text-sm text-slate-700 leading-relaxed break-keep">
              {results[finalType].desc}
            </div>

            <div className="grid grid-cols-1 gap-2 mb-5 text-left text-xs">
              <div className="bg-emerald-50 border border-emerald-100 p-3 rounded-xl">
                <span className="font-bold text-emerald-700 block mb-0.5">👍 환상의 캠핑 짝꿍</span>
                <span className="text-slate-700 break-keep">{results[finalType].goodMatch}</span>
              </div>
              <div className="bg-rose-50 border border-rose-100 p-3 rounded-xl">
                <span className="font-bold text-rose-700 block mb-0.5">💥 환장의 대환장 콤비</span>
                <span className="text-slate-700 break-keep">{results[finalType].badMatch}</span>
              </div>
            </div>

            <div className="space-y-2.5">
              <button
                onClick={() => copyShareLink(finalType)}
                className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white font-bold rounded-xl transition cursor-pointer text-sm shadow-md shadow-indigo-100"
              >
                {copied ? "✅ 복사 완료! 요놈스 단톡방에 붙여넣으세요" : "🔗 내 결과 링크 복사해서 단톡방에 공유하기"}
              </button>
              <button
                onClick={resetTest}
                className="w-full py-3 bg-slate-100 hover:bg-slate-200 active:scale-[0.98] text-slate-700 font-bold rounded-xl transition cursor-pointer text-sm"
              >
                {sharedResult ? "나도 테스트 해보기 (랜덤 20문항)" : "새로운 20문항으로 다시 하기 🔄"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 하단 제작자 크레딧 */}
      <footer style={{ color: "#94a3b8" }} className="mt-5 text-xs text-center">
        Made by <span style={{ color: "#e2e8f0" }} className="font-semibold">전정제</span> · 요놈스 전용
      </footer>
    </main>
  );
}