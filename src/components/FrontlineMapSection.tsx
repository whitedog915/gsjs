import { useState } from 'react';
import { Compass } from 'lucide-react';
import { CDN_BASE, REGIONS } from '../data/scenarioData';
import { ResilientImage } from './ResilientImage';

export function FrontlineMapSection() {
  const [selectedRegionId, setSelectedRegionId] = useState<string>(REGIONS[0].id);

  const activeRegion =
    REGIONS.find((region) => region.id === selectedRegionId) ?? REGIONS[0];

  return (
    <section
      id="map"
      className="border-t border-white/10 bg-[#0B0C0E] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-amber-500">
              03. 북부 전선 작전 구역
            </p>
            <h2
              className="font-display mt-2 text-2xl font-bold tracking-tight text-stone-100 sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              미지의 전선을 정찰하고 생존자와 자원을 확보하십시오
            </h2>
          </div>

          <p className="max-w-sm text-xs leading-relaxed text-stone-400">
            실제 플레이에서는 정찰과 탐색을 수행하기 전까지 각 지역의 상세 정보와
            위험도가 사전에 공개되지 않습니다.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Region List Selector */}
          <div className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#121418] p-2 lg:col-span-4">
            <div className="flex flex-col gap-1">
              {REGIONS.map((region, idx) => {
                const isSelected = region.id === activeRegion.id;
                return (
                  <button
                    key={region.id}
                    type="button"
                    onClick={() => setSelectedRegionId(region.id)}
                    className={`flex min-h-[44px] w-full items-center justify-between gap-3 rounded-md px-3.5 py-2.5 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-amber-500 ${
                      isSelected
                        ? 'bg-[#1D2027] text-stone-100 border border-amber-500/40'
                        : 'text-stone-300 border border-transparent hover:bg-white/5 hover:text-stone-100'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 truncate">
                      <span className="font-mono-tabular text-xs text-amber-500">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="truncate text-sm font-medium">
                        {region.name}
                      </span>
                    </span>
                    <span className="shrink-0 text-[11px] text-stone-400">
                      {region.category}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-3 border-t border-white/10 px-3 pt-3 pb-2 text-xs text-stone-400">
              <div className="flex items-center gap-2">
                <Compass className="h-3.5 w-3.5 text-amber-500 shrink-0" aria-hidden="true" />
                <span>지역 간 거리·지형·이동 시간은 일관되게 계산됩니다.</span>
              </div>
            </div>
          </div>

          {/* Active Region Preview Panel */}
          <div className="flex flex-col overflow-hidden rounded-lg border border-white/10 bg-[#121418] lg:col-span-8">
            <div className="relative aspect-[16/9] w-full bg-[#0B0C0E]">
              <ResilientImage
                key={activeRegion.imageCode}
                src={`${CDN_BASE}/${activeRegion.imageCode}.png`}
                alt={`${activeRegion.name} 전선 배경 일러스트`}
                fallbackTitle={activeRegion.name}
                fallbackSubtitle={activeRegion.status}
                className="h-full w-full"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#121418] via-[#121418]/50 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-2 p-5 sm:p-6">
                <div>
                  <p className="text-xs text-amber-400">
                    {activeRegion.category} · {activeRegion.status}
                  </p>
                  <h3 className="font-display mt-1 text-xl font-bold text-stone-100 sm:text-2xl">
                    {activeRegion.name}
                  </h3>
                </div>
                <span className="font-mono-tabular text-xs text-stone-400">
                  {activeRegion.imageCode}.png
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-6">
              <p className="text-sm leading-relaxed text-stone-300 sm:text-base">
                {activeRegion.description}
              </p>

              <div className="mt-6 border-t border-white/10 pt-4">
                <p className="text-xs font-medium text-stone-400">주요 작전 목표</p>
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-stone-200">
                  {activeRegion.objectives.map((obj, index) => (
                    <span key={obj} className="flex items-center gap-2">
                      {index > 0 && (
                        <span aria-hidden="true" className="text-stone-600">
                          /
                        </span>
                      )}
                      <span>{obj}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
