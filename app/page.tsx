"use client";
import { useState, useEffect, useRef } from "react";
import { questionBank, results, introSubtitles, Question } from "./mbtiData";

type MbtiLetter = "E" | "I" | "S" | "N" | "T" | "F" | "J" | "P";

interface MemberRecord {
  name: string;
  mbti: string;
  updatedAt: string;
}

const MBTI_MATCH_MAP: Record<string, { good: string[]; bad: string[] }> = {
  ESTJ: { good: ["ISFJ", "ISTJ", "ESFJ"], bad: ["INFP", "ENFP"] },
  ESTP: { good: ["ESFP", "ISFJ", "ISTJ"], bad: ["INTJ", "INFJ"] },
  ESFJ: { good: ["ISTP", "ISFP", "ESTJ"], bad: ["INTP", "ENTP"] },
  ESFP: { good: ["ISFJ", "ISTJ", "ESTP"], bad: ["ISTJ", "INTJ"] },
  ENTJ: { good: ["INTP", "INFP", "INTJ"], bad: ["ISFP", "ESFP"] },
  ENTP: { good: ["INFJ", "INTJ", "ENFP"], bad: ["ESTJ", "ISFJ"] },
  ENFJ: { good: ["ENFP", "INFP", "ISFP"], bad: ["ISTJ", "ESTP"] },
  ENFP: { good: ["ESFJ", "INFJ", "INTJ"], bad: ["INTJ", "ISTJ"] },
  ISTJ: { good: ["ESTJ", "ESFJ", "ESTP"], bad: ["ESFP", "ENFP"] },
  ISTP: { good: ["ESFJ", "ESTJ", "ENFJ"], bad: ["ENFJ", "INFP"] },
  ISFJ: { good: ["ESFP", "ESTP", "ESTJ"], bad: ["ENTP", "INTP"] },
  ISFP: { good: ["ENFJ", "ESFJ", "ESTJ"], bad: ["ESTJ", "ENTJ"] },
  INTJ: { good: ["INTP", "ENFP", "ENTP"], bad: ["ESFP", "ESTP"] },
  INTP: { good: ["INTJ", "ENTJ", "ENTP"], bad: ["ESFJ", "ISFJ"] },
  INFJ: { good: ["ENFP", "ENTP", "INFP"], bad: ["ESTP", "ISTP"] },
  INFP: { good: ["ENFJ", "INFJ", "ENTJ"], bad: ["ESTJ", "ISTJ"] },
};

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

// 점수 기반 퍼센트 계산 (둘 다 0점이거나 동률이면 50:50)
function getPercent(a: number, b: number): [number, number] {
  const total = a + b;
  if (total === 0) return [50, 50];
  const pctA = Math.round((a / total) * 100);
  return [pctA, 100 - pctA];
}

export default function Home() {
  const [activeQuestions, setActiveQuestions] = useState<Question[]>([]);
  const [subtitle, setSubtitle] = useState<string>(introSubtitles[0]);
  const [userName, setUserName] = useState<string>("");
  const [nameError, setNameError] = useState<boolean>(false);
  const [step, setStep] = useState<number>(0);
  const [scores, setScores] = useState<Record<MbtiLetter, number>>({
    E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0,
  });
  const [sharedResult, setSharedResult] = useState<string | null>(null);
  const [sharedName, setSharedName] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);
  const [members, setMembers] = useState<MemberRecord[]>([]);
  const [loadingMembers, setLoadingMembers] = useState<boolean>(false);
  const savedOnceRef = useRef<boolean>(false);

  const fetchMembers = async () => {
    try {
      setLoadingMembers(true);
      const res = await fetch("/api/results");
      if (res.ok) {
        const data = await res.json();
        setMembers(data.members || []);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingMembers(false);
    }
  };

  useEffect(() => {
    setActiveQuestions(getRandom20Questions());
    setSubtitle(getRandomSubtitle());
    fetchMembers();

    if (typeof window !== "undefined" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(console.error);
    }

    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const resParam = params.get("result")?.toUpperCase();
      const nameParam = params.get("name");
      if (resParam && results[resParam]) {
        setSharedResult(resParam);
        if (nameParam) setSharedName(nameParam);
        setStep(21);
      }
    }
  }, []);

  const handleStart = () => {
    if (!userName.trim()) {
      setNameError(true);
      return;
    }
    setNameError(false);
    savedOnceRef.current = false;
    setStep(1);
  };

  // type이 "NEUTRAL"이면 점수 변동 없이 다음 문항으로 이동
  const handleAnswer = (type: string) => {
    const nextScores = { ...scores };
    if (type !== "NEUTRAL") {
      const letter = type as MbtiLetter;
      nextScores[letter] = nextScores[letter] + 1;
      setScores(nextScores);
    }

    const nextStep = step + 1;
    setStep(nextStep);

    const totalQ = activeQuestions.length || 20;
    if (nextStep > totalQ && !sharedResult && userName.trim() && !savedOnceRef.current) {
      savedOnceRef.current = true;
      const ei = nextScores.E >= nextScores.I ? "E" : "I";
      const sn = nextScores.S >= nextScores.N ? "S" : "N";
      const tf = nextScores.T >= nextScores.F ? "T" : "F";
      const jp = nextScores.J >= nextScores.P ? "J" : "P";
      const computedMbti = `${ei}${sn}${tf}${jp}`;

      setLoadingMembers(true);
      fetch("/api/results", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: userName.trim(), mbti: computedMbti }),
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.members) setMembers(data.members);
        })
        .catch(console.error)
        .finally(() => setLoadingMembers(false));
    }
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
    setSharedName(null);
    setCopied(false);
    savedOnceRef.current = false;
    setStep(0);
    fetchMembers();
    if (typeof window !== "undefined") {
      window.history.replaceState({}, "", window.location.pathname);
    }
  };

  const copyShareLink = (type: string) => {
    if (typeof window !== "undefined") {
      const displayName = sharedName || userName.trim();
      const query = displayName
        ? `?result=${type}&name=${encodeURIComponent(displayName)}`
        : `?result=${type}`;
      const url = `${window.location.origin}${window.location.pathname}${query}`;
      navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const totalQ = activeQuestions.length || 20;
  const finalType = step > totalQ ? getMbtiResult() : null;
  const progress = step > 0 && step <= totalQ ? (step / totalQ) * 100 : 0;
  const currentDisplayName = sharedName || userName.trim();

  const uniqueMembers = Array.from(
    new Map(members.map((m) => [m.name, m])).values()
  );
  const otherMembers = uniqueMembers.filter((m) => m.name !== currentDisplayName);
  const matchRule = finalType ? MBTI_MATCH_MAP[finalType] : null;
  const goodMatchedMembers = matchRule
    ? otherMembers.filter((m) => matchRule.good.includes(m.mbti))
    : [];
  const badMatchedMembers = matchRule
    ? otherMembers.filter((m) => matchRule.bad.includes(m.mbti))
    : [];

  // 4개 지표 퍼센트 데이터 (공유 링크로 들어온 경우에는 표시 생략)
  const [ePct, iPct] = getPercent(scores.E, scores.I);
  const [sPct, nPct] = getPercent(scores.S, scores.N);
  const [tPct, fPct] = getPercent(scores.T, scores.F);
  const [jPct, pPct] = getPercent(scores.J, scores.P);
  const hasScoreData = !sharedResult && Object.values(scores).some((v) => v > 0);

  const traitBars = [
    { leftLabel: "외향 E", rightLabel: "내향 I", leftPct: ePct, rightPct: iPct, color: "bg-amber-500" },
    { leftLabel: "감각 S", rightLabel: "직관 N", leftPct: sPct, rightPct: nPct, color: "bg-emerald-500" },
    { leftLabel: "사고 T", rightLabel: "감정 F", leftPct: tPct, rightPct: fPct, color: "bg-sky-500" },
    { leftLabel: "판단 J", rightLabel: "인식 P", leftPct: jPct, rightPct: pPct, color: "bg-indigo-500" },
  ];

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

      {/* 1. 시작 화면 */}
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

          <div className="relative mb-6 flex flex-col items-center">
            <div className="absolute -inset-2 bg-amber-400/20 rounded-[2.2rem] blur-xl pointer-events-none" />

            <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-[2rem] overflow-hidden border-[4px] border-white shadow-2xl bg-indigo-950">
              <img
                src="/icon.png"
                alt="나원주 캐리커처"
                style={{ transform: "scale(1.42) translateY(4%)" }}
                className="w-full h-full object-cover"
              />
            </div>

            <div
              style={{ backgroundColor: "#ffffff", color: "#0f172a" }}
              className="relative -mt-4 z-10 px-4 py-2 rounded-full shadow-lg border-2 border-indigo-950/20 text-xs sm:text-[13px] font-extrabold flex items-center gap-1"
            >
              <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[8px] border-b-white" />
              <span>어제까진 금주, 오늘부턴 요놈스! 🍻</span>
            </div>
          </div>

          <p
            style={{ color: "#e2e8f0" }}
            className="text-sm sm:text-[15px] mb-5 leading-relaxed break-keep whitespace-pre-line min-h-[44px] flex items-center justify-center font-medium"
          >
            {subtitle}
          </p>

          <div className="w-full mb-3">
            <input
              type="text"
              value={userName}
              onChange={(e) => {
                setUserName(e.target.value);
                if (nameError) setNameError(false);
              }}
              onKeyDown={(e) => e.key === "Enter" && handleStart()}
              placeholder="본인 이름 또는 별명 입력 (예: 홍석찬, 땡미)"
              maxLength={12}
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.95)",
                color: "#0f172a",
              }}
              className={`w-full px-4 py-3.5 rounded-2xl text-center font-bold text-sm sm:text-base outline-none shadow-inner transition ${
                nameError
                  ? "ring-4 ring-rose-500 border-2 border-rose-500"
                  : "border-2 border-indigo-300/50 focus:ring-4 focus:ring-amber-400/50"
              }`}
            />
            {nameError && (
              <p style={{ color: "#fda4af" }} className="text-xs font-bold mt-1.5">
                ⚠️ 궁합 매칭을 위해 이름(또는 별명)을 먼저 입력해 주세요!
              </p>
            )}
          </div>

          <button
            onClick={handleStart}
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

      {/* 2. 질문 진행 화면 (3지선다: A / 애매해요 / B) */}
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
              {userName ? `${userName}님 분석 중` : "요놈스 실화 기반"}
            </span>
          </div>

          <h2 className="text-[15.5px] sm:text-[17.5px] font-bold text-slate-800 mb-6 min-h-[112px] flex items-center justify-center leading-relaxed break-keep bg-slate-50/80 p-4 rounded-2xl border border-slate-100">
            {activeQuestions[step - 1].question}
          </h2>

          <div className="space-y-3">
            {/* 첫 번째 선택지 (A) */}
            <button
              onClick={() => handleAnswer(activeQuestions[step - 1].options[0].type)}
              className="w-full p-4 text-left border-2 border-slate-200 active:border-indigo-600 active:bg-indigo-50 sm:hover:border-indigo-500 sm:hover:bg-indigo-50/70 active:scale-[0.99] rounded-2xl transition text-slate-700 font-semibold text-[14px] sm:text-[15px] leading-snug break-keep cursor-pointer touch-manipulation"
            >
              {activeQuestions[step - 1].options[0].text}
            </button>

            {/* 가운데 중립 선택지 (애매한 경우) */}
            <button
              onClick={() => handleAnswer("NEUTRAL")}
              className="w-full py-3 px-4 text-center border-2 border-dashed border-slate-300 bg-slate-50 active:border-amber-500 active:bg-amber-50 sm:hover:border-slate-400 sm:hover:bg-slate-100 active:scale-[0.99] rounded-2xl transition text-slate-500 font-bold text-[13.5px] cursor-pointer touch-manipulation"
            >
              🤔 애매해요 / 상황에 따라 달라요
            </button>

            {/* 두 번째 선택지 (B) */}
            <button
              onClick={() => handleAnswer(activeQuestions[step - 1].options[1].type)}
              className="w-full p-4 text-left border-2 border-slate-200 active:border-indigo-600 active:bg-indigo-50 sm:hover:border-indigo-500 sm:hover:bg-indigo-50/70 active:scale-[0.99] rounded-2xl transition text-slate-700 font-semibold text-[14px] sm:text-[15px] leading-snug break-keep cursor-pointer touch-manipulation"
            >
              {activeQuestions[step - 1].options[1].text}
            </button>
          </div>
        </div>
      )}

      {/* 3. 결과 화면 (캐리커처 + 성향 퍼센트 그래프 + 위인 분석 + 실시간 궁합 매칭) */}
      {step > totalQ && finalType && results[finalType] && (
        <div className="w-full max-w-md my-auto bg-white rounded-3xl shadow-2xl p-6 sm:p-7 text-center relative overflow-hidden">
          <div className="py-1">
            {currentDisplayName && (
              <p className="text-xs font-extrabold text-indigo-600 mb-1">
                🍻 {currentDisplayName}님의 요놈스 성향 분석 결과
              </p>
            )}

            <span className="inline-block px-3 py-1 bg-amber-100 text-amber-800 text-xs font-extrabold rounded-full mb-2">
              당신과 영혼이 닮은 인물 · {results[finalType].figure}
            </span>

            <div className="my-2.5 flex justify-center">
              <div className="w-36 h-44 sm:w-40 sm:h-48 rounded-2xl overflow-hidden border-2 border-slate-200 shadow-md bg-amber-50/40">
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
            <h2 className="text-base sm:text-lg font-extrabold text-slate-800 mb-3 break-keep leading-snug">
              "{results[finalType].nickname}"
            </h2>

            {/* 내 성향 강도(%) 막대그래프 */}
            {hasScoreData && (
              <div className="bg-slate-50 border border-slate-200/80 p-3.5 rounded-2xl mb-4 text-left space-y-2.5">
                <span className="text-xs font-black text-slate-700 block">
                  📊 나의 요놈스 성향 그래프
                </span>
                {traitBars.map((bar) => (
                  <div key={bar.leftLabel} className="space-y-1">
                    <div className="flex justify-between text-[11px] font-bold">
                      <span className={bar.leftPct >= bar.rightPct ? "text-slate-900" : "text-slate-400"}>
                        {bar.leftLabel} {bar.leftPct}%
                      </span>
                      <span className={bar.rightPct > bar.leftPct ? "text-slate-900" : "text-slate-400"}>
                        {bar.rightPct}% {bar.rightLabel}
                      </span>
                    </div>
                    <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden flex">
                      <div
                        className={`${bar.color} h-full transition-all duration-500`}
                        style={{ width: `${bar.leftPct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="bg-slate-50 border border-slate-100 p-3.5 rounded-2xl mb-4 text-left text-[13px] sm:text-sm text-slate-700 leading-relaxed break-keep">
              {results[finalType].desc}
            </div>

            {/* 실시간 요놈스 멤버 궁합 매칭 박스 */}
            <div className="bg-indigo-50/70 border border-indigo-100 p-3.5 rounded-2xl mb-4 text-left">
              <div className="mb-2">
                <span className="text-xs font-black text-indigo-900">
                  🎯 실시간 요놈스 멤버 궁합 매칭
                </span>
              </div>

              {loadingMembers ? (
                <p className="text-xs text-slate-500 py-2">멤버 데이터 불러오는 중...</p>
              ) : (
                <div className="space-y-2 text-xs">
                  <div className="bg-white p-2.5 rounded-xl border border-emerald-200/80">
                    <span className="font-bold text-emerald-700 block mb-1">
                      👍 지금 우리 모임 중 환상의 캠핑 짝꿍
                    </span>
                    {goodMatchedMembers.length > 0 ? (
                      <div className="flex flex-wrap gap-1.5">
                        {goodMatchedMembers.map((m) => (
                          <span
                            key={m.name}
                            className="inline-flex items-center gap-1 px-2.5 py-1 bg-emerald-100 text-emerald-900 font-extrabold rounded-lg"
                          >
                            {m.name} ({m.mbti} · {results[m.mbti]?.figure})
                          </span>
                        ))}
                      </div>
                    ) : (
                      <span className="text-slate-500 block">
                        아직 찰떡 유형({matchRule?.good.join(", ")}) 멤버가 없어요. 단톡방에 공유해서 찾아보세요!
                      </span>
                    )}
                    <span className="text-[11px] text-slate-400 block mt-1">
                      ※ 이론상 궁합: {results[finalType].goodMatch}
                    </span>
                  </div>

                  <div className="bg-white p-2.5 rounded-xl border border-rose-200/80">
                    <span className="font-bold text-rose-700 block mb-1">
                      💥 지금 우리 모임 중 환장의 대환장 콤비
                    </span>
                    {badMatchedMembers.length > 0 ? (
                      <div className="flex flex-wrap gap-1.5">
                        {badMatchedMembers.map((m) => (
                          <span
                            key={m.name}
                            className="inline-flex items-center gap-1 px-2.5 py-1 bg-rose-100 text-rose-900 font-extrabold rounded-lg"
                          >
                            {m.name} ({m.mbti} · {results[m.mbti]?.figure})
                          </span>
                        ))}
                      </div>
                    ) : (
                      <span className="text-slate-500 block">
                        아직 상극 유형({matchRule?.bad.join(", ")}) 멤버가 안 나타났습니다 (평화 유지 중!)
                      </span>
                    )}
                    <span className="text-[11px] text-slate-400 block mt-1">
                      ※ 이론상 상극: {results[finalType].badMatch}
                    </span>
                  </div>

                  {uniqueMembers.length > 0 && (
                    <div className="pt-1.5 border-t border-indigo-100">
                      <span className="text-[11px] font-bold text-slate-500 block mb-1.5">
                        📋 요놈스 멤버 성향 현황
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {uniqueMembers.map((m) => (
                          <span
                            key={m.name}
                            className={`px-2 py-0.5 rounded-md text-[11px] font-bold ${
                              m.name === currentDisplayName
                                ? "bg-indigo-600 text-white"
                                : "bg-white text-slate-700 border border-slate-200"
                            }`}
                          >
                            {m.name} · {m.mbti}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="space-y-3">
            {activeQuestions[step - 1].options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswer(option.type)}
                className={
                  option.type === "NEUTRAL"
                    ? "w-full p-3.5 text-left border-2 border-dashed border-slate-300 bg-slate-50 active:border-amber-500 active:bg-amber-50 sm:hover:border-slate-400 sm:hover:bg-slate-100 active:scale-[0.99] rounded-2xl transition text-slate-600 font-semibold text-[13.5px] sm:text-[14.5px] leading-snug break-keep cursor-pointer touch-manipulation"
                    : "w-full p-4 text-left border-2 border-slate-200 active:border-indigo-600 active:bg-indigo-50 sm:hover:border-indigo-500 sm:hover:bg-indigo-50/70 active:scale-[0.99] rounded-2xl transition text-slate-700 font-semibold text-[14px] sm:text-[15px] leading-snug break-keep cursor-pointer touch-manipulation"
                }
              >
                {option.text}
              </button>
            ))}
          </div>
      )}

      <footer style={{ color: "#94a3b8" }} className="mt-5 text-xs text-center">
        Made by <span style={{ color: "#e2e8f0" }} className="font-semibold">전정제</span> · 요놈스 전용
      </footer>
    </main>
  );
}