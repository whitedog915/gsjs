import { useState } from 'react';
import { COMMANDER_ACTIVITIES, SHOP_CATEGORIES } from '../data/scenarioData';

export function CommanderPerksSection() {
  const [selectedActivityGroup, setSelectedActivityGroup] = useState<string>(
    COMMANDER_ACTIVITIES[0].group
  );

  const activeGroup =
    COMMANDER_ACTIVITIES.find((g) => g.group === selectedActivityGroup) ??
    COMMANDER_ACTIVITIES[0];

  return (
    <section
      id="commander-shop"
      className="border-t border-white/10 bg-[#0E1014] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-amber-500">
              04. 플레이어 전용 특전 · 지휘관 상점 및 요새 경영
            </p>
            <h2
              className="font-display mt-2 text-2xl font-bold tracking-tight text-stone-100 sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              절망적인 전황을 뒤집는 오직 지휘관만의 특권
            </h2>
          </div>

          <p className="max-w-sm text-xs leading-relaxed text-stone-400">
            후방 보급이 끊긴 고립 전선이지만, 빙의한 지휘관에게는 요새와 부대를
            직접 성장시킬 수 있는 전용 상점과 전권이 주어집니다.
          </p>
        </div>

        {/* Highlight Banner: Commander Exclusive Shop */}
        <div className="mt-10 rounded-lg border border-amber-500/30 bg-[#141518] p-6 sm:p-8">
          <div className="flex flex-col gap-4 border-b border-white/10 pb-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-medium text-amber-400">
                플레이어 독점 특전 시스템
              </p>
              <h3 className="font-display mt-1.5 text-xl font-bold text-stone-100 sm:text-2xl">
                지휘관 전용 상점
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone-300">
                부대원 누구도 존재를 알지 못하는, 오직 플레이어만 열람하고 구매할 수
                있는 특수 보급 상점입니다. 마정석과 전과를 통해 구매한 물품은 실제
                전장에 즉시 전달되어 반파된 요새와 병력을 단숨에 탈바꿈시킵니다.
              </p>
            </div>

            <div className="shrink-0 rounded-md border border-white/10 bg-[#0B0C0E] px-4 py-3 text-xs text-stone-300">
              <p className="text-stone-400">해금 및 이용 조건</p>
              <p className="mt-1 font-medium text-amber-400">
                웨이브 방어 보상 및 전선 조건 달성 시 신규 상품 해금
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {SHOP_CATEGORIES.map((item) => (
              <article
                key={item.code}
                className="flex flex-col justify-between rounded-md border border-white/10 bg-[#0E1014] p-5"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-stone-400">
                    <span className="font-mono-tabular font-semibold text-amber-500">
                      {item.code}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.tag}</span>
                  </div>
                  <h4 className="font-display mt-2 text-lg font-bold text-stone-100">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-stone-300">
                    {item.desc}
                  </p>
                </div>

                <p className="mt-4 border-t border-white/10 pt-3 text-xs text-amber-400/90">
                  {item.highlight}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Commander Authority & Fortress Management */}
        <div className="mt-8 rounded-lg border border-white/10 bg-[#121418] p-6 sm:p-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h3 className="font-display text-lg font-bold text-stone-100 sm:text-xl">
                부대 지휘 및 영지 통치 권한
              </h3>
              <p className="mt-1.5 text-sm text-stone-400">
                제13수비대대와 툴리움 소속 영지의 운명은 모두 지휘관의 결단에 달려 있습니다.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="지휘관 활동 분류"
              className="flex flex-wrap gap-1.5 rounded-md border border-white/10 bg-[#0B0C0E] p-1"
            >
              {COMMANDER_ACTIVITIES.map((group) => {
                const isSelected = group.group === activeGroup.group;
                return (
                  <button
                    key={group.group}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => setSelectedActivityGroup(group.group)}
                    className={`min-h-[38px] rounded px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-amber-500 ${
                      isSelected
                        ? 'bg-amber-600 text-stone-950 font-semibold'
                        : 'text-stone-300 hover:text-stone-100'
                    }`}
                  >
                    {group.group}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {activeGroup.items.map((activity, idx) => (
              <div
                key={activity}
                className="rounded-md border border-white/10 bg-[#0B0C0E] p-4"
              >
                <span className="font-mono-tabular text-xs text-amber-500">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <p className="mt-1.5 text-sm font-semibold text-stone-100">
                  {activity}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
