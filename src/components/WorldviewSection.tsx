const WORLD_CARDS = [
  {
    index: '01',
    span: 'lg:col-span-2',
    title: '18~19세기 제국주의와 마력 병기의 공존',
    subtitle: '아이라이츠 제국 · 북방방위사령부 예하 제13수비대대',
    body: '소총과 대포, 검술이 주를 이루는 제국주의 시대에 마법과 마력 병기, 비공전함까지 존재하는 전장입니다. 북부 툴리움 지역에서 터진 대규모 괴수 재난으로 북방방위군 본대가 사실상 궤멸하면서, 철의 요새는 고립된 채 최전선을 홀로 지탱하고 있습니다.',
  },
  {
    index: '02',
    span: 'lg:col-span-1',
    title: '만물의 동력원, 마정석',
    subtitle: '건설 · 복구 · 제작 · 아티팩트 가동',
    body: '초기 보유량은 0입니다. 무너진 방벽 복구부터 무기 생산, 연구, 수성 아티팩트 가동, 지휘관 상점 이용까지 모든 발전의 근간이 되는 핵심 자원입니다.',
  },
  {
    index: '03',
    span: 'lg:col-span-1',
    title: '불신 속에서 이어받은 지휘권',
    subtitle: '대령 계급 · 영지 통치 및 전권 행사',
    body: '전임자는 부하들을 버리고 도주하려다 결국 스스로 목숨을 끊었습니다. 제13수비대대의 모든 지휘권을 쥐고 깨어났지만, 병사들과 간부들의 시선은 차갑기만 합니다.',
  },
  {
    index: '04',
    span: 'lg:col-span-2',
    title: '당신의 판단에 따라 움직이는 살아있는 전선',
    subtitle: '냉혹한 전장 변수 · 독립적 사건과 정찰',
    body: '전선의 날씨와 괴수들의 이동, 인접 부대와 생존자들의 행보는 매 순간 변화합니다. 어떤 전술과 준비로 맞서느냐에 따라 아군이 살아남을 수도, 치명적인 손실을 입을 수도 있는 극한의 생존 무대입니다.',
  },
];

export function WorldviewSection() {
  return (
    <section id="worldview" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="max-w-2xl">
        <p className="text-xs font-medium text-amber-500">01. 세계관과 배경</p>
        <h2
          className="font-display mt-2 text-2xl font-bold tracking-tight text-stone-100 sm:text-3xl"
          style={{ textWrap: 'balance' }}
        >
          무너진 요새에서 증명해야 할 지휘관의 자격
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-stone-400 sm:text-base">
          본대가 궤멸하고 통신마저 두절된 북부 툴리움 최전선. 14일마다 몰아치는
          괴수 군단 속에서 부대를 재건하고 신뢰를 되찾아야 합니다.
        </p>
      </div>

      {/* Asymmetric Bento Grid */}
      <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
        {WORLD_CARDS.map((card) => (
          <article
            key={card.index}
            className={`${card.span} flex flex-col justify-between rounded-lg border border-white/10 bg-[#121418] p-6 sm:p-7`}
          >
            <div>
              <div className="flex items-center gap-2 text-xs text-stone-400">
                <span className="font-mono-tabular font-semibold text-amber-500">
                  {card.index}
                </span>
                <span aria-hidden="true">·</span>
                <span>{card.subtitle}</span>
              </div>

              <h3 className="font-display mt-3 text-lg font-bold text-stone-100 sm:text-xl">
                {card.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-stone-300">
                {card.body}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
