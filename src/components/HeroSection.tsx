import { ArrowDownRight, Shield } from 'lucide-react';
import { CDN_BASE } from '../data/scenarioData';
import { ResilientImage } from './ResilientImage';

const INITIAL_METRICS = [
  {
    label: '잔존 병력',
    value: '48명',
    detail: '부상 및 마나 중독자 포함 가용 인원',
  },
  {
    label: '철의 요새 상태',
    value: '반파 · 3/12기',
    detail: '동쪽 방벽 붕괴 · 수성 아티팩트 3기 가동',
  },
  {
    label: '보유 마정석',
    value: '0',
    detail: '후방 통신 두절 · 지원 여부 불명확',
  },
  {
    label: '첫 괴수 웨이브',
    value: 'D-14',
    detail: '14일 주기 대규모 괴수 군단 습격 예고',
  },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-white/10">
      {/* Atmospheric Battlefield Backdrop */}
      <div className="absolute inset-0 z-0">
        <img
          src={`${CDN_BASE}/bg4.png`}
          alt="아이라이츠 제국 북부 황야 전경"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover opacity-30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0B0C0E]/85 via-[#0B0C0E]/80 to-[#0B0C0E]"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 pt-14 pb-12 sm:px-6 lg:px-8 lg:pt-20 lg:pb-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          {/* Left Column: Core Story Premise & Navigation */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-xs font-medium tracking-wide text-stone-400">
                아이라이츠 제국 · 북부 툴리움 전선 · 군사 판타지 생존 캐릭터챗
              </p>

              <h1
                className="font-display mt-4 font-bold leading-[1.18] tracking-tight text-stone-100"
                style={{
                  fontSize: 'clamp(2.15rem, 4vw, 3.35rem)',
                  textWrap: 'balance',
                }}
              >
                버려진 괴수전선의 무능한 지휘관으로 빙의했다
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-stone-300 sm:text-[17px]">
                북방방위군 본대가 괴수 재난으로 궤멸하고 후방과의 통신마저 끊긴 최전선.
                병사들을 버리고 도망치려다 생을 마감한 비겁한 대령의 몸에서 깨어난 당신은,
                모두의 불신 속에서 반파된 철의 요새와 48명의 잔존 병력을 이끌고 14일 뒤
                들이닥칠 괴수 웨이브를 막아내야 합니다.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#commander-shop"
                className="inline-flex min-h-[44px] items-center gap-2.5 rounded-md bg-amber-600 px-6 py-3 text-sm font-semibold text-stone-950 transition-colors duration-150 hover:bg-amber-500 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
              >
                <Shield className="h-4 w-4" aria-hidden="true" />
                <span>지휘관 특전 · 상점 보기</span>
              </a>

              <a
                href="#characters"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-white/15 bg-[#14161A]/80 px-5 py-3 text-sm font-medium text-stone-200 transition-colors duration-150 hover:border-amber-500/50 hover:text-amber-300 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
              >
                <span>주요 인물 살펴보기</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Immersive Frontline Briefing Card */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-lg border border-white/10 bg-[#121418]">
              <div className="border-b border-white/10 bg-[#171A20] px-4 py-3">
                <p className="font-mono-tabular text-xs font-medium text-amber-400">
                  제13수비대대 · 철의 요새 긴급 현황 보고
                </p>
              </div>

              <div className="grid flex-1 grid-cols-1 sm:grid-cols-5">
                <div className="relative min-h-[220px] sm:col-span-2 sm:min-h-full">
                  <ResilientImage
                    src={`${CDN_BASE}/st1.png`}
                    alt="스텔라 대위 일러스트"
                    fallbackTitle="스텔라 대위"
                    fallbackSubtitle="제13수비대대 참모"
                    className="h-full w-full [&_img]:object-top"
                  />
                </div>

                <div className="flex flex-col justify-between p-5 sm:col-span-3">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-stone-400">
                      <span className="font-semibold text-stone-200">스텔라</span>
                      <span aria-hidden="true">·</span>
                      <span>대위</span>
                      <span aria-hidden="true">·</span>
                      <span>참모</span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-stone-200">
                      스텔라🗨️| "정신이 드셨습니까, 대령님. 현재 가용 병력은 48명,
                      수성 아티팩트는 3기만 가동 중입니다. 이번에는 어떤 명령을
                      내리실지 지켜보겠습니다."
                    </p>
                  </div>

                  <div className="mt-5 border-t border-white/10 pt-3">
                    <p className="font-mono-tabular text-xs text-stone-400">
                      계급: 대령 · 위치: 철의 요새 · 웨이브까지 14일
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Initial Status Strip */}
        <div className="mt-12 grid grid-cols-1 divide-y divide-white/10 rounded-lg border border-white/10 bg-[#111317]/90 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {INITIAL_METRICS.map((metric) => (
            <div key={metric.label} className="p-5">
              <p className="text-xs font-medium text-stone-400">{metric.label}</p>
              <p className="font-mono-tabular mt-1.5 text-2xl font-semibold tracking-tight text-stone-100">
                {metric.value}
              </p>
              <p className="mt-1 text-xs text-stone-400">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
