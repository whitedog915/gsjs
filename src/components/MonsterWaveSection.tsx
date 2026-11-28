import { AlertTriangle } from 'lucide-react';
import { CDN_BASE, MONSTER_LEGIONS } from '../data/scenarioData';
import { ResilientImage } from './ResilientImage';

export function MonsterWaveSection() {
  return (
    <section
      id="waves"
      className="border-t border-white/10 bg-[#0B0C0E] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-amber-500">
              05. 14일 주기의 습격 · 괴수 웨이브
            </p>
            <h2
              className="font-display mt-2 text-2xl font-bold tracking-tight text-stone-100 sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              매 14일, 북부 전선을 덮치는 여섯 괴수 군단
            </h2>
          </div>

          <p className="max-w-sm text-xs leading-relaxed text-stone-400">
            준비 상태와 병력 배치, 요새 방어 시설과 지형 활용에 따라 웨이브의
            결과가 완전히 달라집니다.
          </p>
        </div>

        {/* Wave Stakes Banner */}
        <div className="mt-10 rounded-lg border border-red-900/50 bg-[#151113] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-red-900/40 pb-4">
            <div className="flex items-center gap-2.5 text-red-400">
              <AlertTriangle className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span className="font-mono-tabular text-sm font-semibold tracking-wide">
                D-14 대규모 괴수 군단 습격 경고
              </span>
            </div>
            <span className="text-xs text-stone-400">
              병력 · 장비 · 전략 · 지형 종합 판정
            </span>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-5 text-sm text-stone-300 md:grid-cols-3">
            <div>
              <p className="text-xs font-medium text-stone-400">변이하는 위협</p>
              <p className="mt-1 leading-relaxed">
                마력 폭주와 오염된 환경 속에서 태어난 괴수들은 종류와 등급이
                천차만별이며, 전황에 따라 변이해 예상을 빗나가기도 합니다.
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-stone-400">방어 실패의 대가</p>
              <p className="mt-1 leading-relaxed">
                방어선이 뚫리면 실제 아군 사망자와 요새 시설 파괴, 어렵게 모은
                자원 손실이 그대로 이어지는 냉혹한 전장입니다.
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-stone-400">방어 성공의 보상</p>
              <p className="mt-1 leading-relaxed">
                웨이브를 버텨내면 막대한 마정석 보상과 함께 지휘관 전용 상점의
                새로운 무기와 아티팩트가 해금됩니다.
              </p>
            </div>
          </div>
        </div>

        {/* 6 Monster Legion Cards with Corrected Image Codes (ms1~ms6) */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {MONSTER_LEGIONS.map((legion) => (
            <article
              key={legion.id}
              className="flex flex-col overflow-hidden rounded-lg border border-white/10 bg-[#121418]"
            >
              <div className="relative aspect-[16/10] w-full bg-[#0B0C0E]">
                <ResilientImage
                  src={`${CDN_BASE}/${legion.code}.png`}
                  alt={`${legion.name} 일러스트`}
                  fallbackTitle={legion.name}
                  fallbackSubtitle={legion.threatType}
                  className="h-full w-full"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#121418] to-transparent"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="text-xs text-amber-500">{legion.threatType}</p>
                  <h3 className="font-display mt-1 text-lg font-bold text-stone-100">
                    {legion.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-300">
                    {legion.summary}
                  </p>
                </div>

                <p className="mt-4 border-t border-white/10 pt-3 text-xs leading-relaxed text-stone-400">
                  {legion.tacticalNote}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
