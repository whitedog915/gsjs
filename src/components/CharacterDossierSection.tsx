import { useState } from 'react';
import { CHARACTERS, CDN_BASE, EXPRESSIONS } from '../data/scenarioData';
import { ResilientImage } from './ResilientImage';

export function CharacterDossierSection() {
  const [selectedId, setSelectedId] = useState<string>(CHARACTERS[0].id);
  const [expressionCode, setExpressionCode] = useState<number>(1);

  const activeChar = CHARACTERS.find((c) => c.id === selectedId) ?? CHARACTERS[0];
  const currentExpression =
    EXPRESSIONS.find((e) => e.code === expressionCode) ?? EXPRESSIONS[0];

  const handleSelectCharacter = (id: string) => {
    setSelectedId(id);
    setExpressionCode(1);
  };

  const portraitUrl = `${CDN_BASE}/${activeChar.prefix}${expressionCode}.png`;

  return (
    <section
      id="characters"
      className="border-t border-white/10 bg-[#0E1014] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-amber-500">
              02. 제13수비대대 주요 인물
            </p>
            <h2
              className="font-display mt-2 text-2xl font-bold tracking-tight text-stone-100 sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              불신에서 시작해 전우로 거듭나는 다섯 명의 인물
            </h2>
          </div>

          <p className="max-w-sm text-xs leading-relaxed text-stone-400">
            호감도가 높다고 무조건 복종하지 않으며, 낮다고 무조건 적대하지 않습니다.
            각 인물의 성격과 직책에 따라 독립적으로 반응합니다.
          </p>
        </div>

        {/* Character Selector Tabs */}
        <div
          role="tablist"
          aria-label="주요 인물 선택"
          className="mt-8 flex flex-wrap gap-1.5 rounded-lg border border-white/10 bg-[#121418] p-1.5"
        >
          {CHARACTERS.map((char) => {
            const isSelected = char.id === activeChar.id;
            return (
              <button
                key={char.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => handleSelectCharacter(char.id)}
                className={`min-h-[40px] flex-1 rounded-md px-4 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 ${
                  isSelected
                    ? 'bg-amber-600 text-stone-950 font-semibold'
                    : 'text-stone-300 hover:bg-white/5 hover:text-stone-100'
                }`}
              >
                {char.name} · {char.rank}
              </button>
            );
          })}
        </div>

        {/* Active Character Dossier Panel */}
        <div className="mt-6 grid grid-cols-1 items-stretch overflow-hidden rounded-lg border border-white/10 bg-[#121418] lg:grid-cols-12">
          {/* Portrait & Expression Controls */}
          <div className="flex flex-col border-b border-white/10 bg-[#0B0C0E] lg:col-span-5 lg:border-r lg:border-b-0">
            <div className="relative aspect-[3/4] w-full flex-1 overflow-hidden">
              <ResilientImage
                key={`${activeChar.id}-${expressionCode}`}
                src={portraitUrl}
                alt={`${activeChar.name} ${currentExpression.label} 일러스트`}
                fallbackTitle={activeChar.name}
                fallbackSubtitle={`${activeChar.rank} · ${activeChar.role}`}
                className="h-full w-full [&_img]:object-top"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0B0C0E] via-[#0B0C0E]/60 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4">
                <div>
                  <p className="font-display text-xl font-bold text-stone-100">
                    {activeChar.name}
                  </p>
                  <p className="mt-0.5 text-xs text-stone-300">
                    {activeChar.rank} · {activeChar.role}
                  </p>
                </div>
                <span className="font-mono-tabular text-xs text-amber-400">
                  {activeChar.prefix}
                  {expressionCode}.png
                </span>
              </div>
            </div>

            {/* 5-Expression Switcher */}
            <div className="border-t border-white/10 bg-[#111317] p-3">
              <p className="mb-2 text-[11px] font-medium text-stone-400">
                감정 상태별 일러스트 전환
              </p>
              <div className="grid grid-cols-5 gap-1.5">
                {EXPRESSIONS.map((exp) => {
                  const isExpActive = exp.code === expressionCode;
                  return (
                    <button
                      key={exp.code}
                      type="button"
                      onClick={() => setExpressionCode(exp.code)}
                      className={`min-h-[36px] rounded px-2 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-amber-500 ${
                        isExpActive
                          ? 'bg-stone-100 text-stone-950 font-semibold'
                          : 'bg-[#181B21] text-stone-300 hover:bg-[#22262E] hover:text-stone-100'
                      }`}
                    >
                      {exp.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Character Metadata & Psychology */}
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
            <div>
              {/* Unboxed Metadata Row */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-white/10 pb-4 text-xs text-stone-400">
                <span>
                  계급 <strong className="font-medium text-stone-200">{activeChar.rank}</strong>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  직책 <strong className="font-medium text-stone-200">{activeChar.role}</strong>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  초기 호감도{' '}
                  <strong className="font-mono-tabular font-semibold text-amber-400">
                    {activeChar.initialAffinity}
                  </strong>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  상태 <strong className="font-medium text-stone-200">{activeChar.status}</strong>
                </span>
              </div>

              {/* Structured Profile Grid */}
              <dl className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-medium text-stone-400">외모 및 인상</dt>
                  <dd className="mt-1 text-sm text-stone-200">{activeChar.appearance}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-stone-400">무기 및 특기</dt>
                  <dd className="mt-1 text-sm text-stone-200">
                    {activeChar.weaponOrSpecialty}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-stone-400">성격</dt>
                  <dd className="mt-1 text-sm text-stone-200">{activeChar.personality}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-stone-400">말투</dt>
                  <dd className="mt-1 text-sm text-stone-200">{activeChar.speechStyle}</dd>
                </div>
              </dl>

              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="text-xs font-medium text-stone-400">초기 심리 상태 및 태도</p>
                <p className="mt-1.5 text-sm leading-relaxed text-stone-300">
                  {activeChar.psychology}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-stone-400">
                  {activeChar.notes}
                </p>
              </div>
            </div>

            {/* Dialogue Excerpt */}
            <div className="mt-7 rounded-md border border-white/10 bg-[#171A20] p-4 sm:p-5">
              <p className="text-[11px] font-medium text-amber-500">대사 출력 예시</p>
              <p className="mt-2 text-sm leading-relaxed text-stone-100">
                {activeChar.sampleDialogue}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
