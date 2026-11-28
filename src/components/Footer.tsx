export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#08090B] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-base font-bold text-stone-200">
            버려진 괴수전선의 무능한 지휘관으로 빙의했다
          </p>
          <p className="mt-1 text-xs text-stone-500">
            아이라이츠 제국 북부 툴리움 · 제13수비대대 철의 요새 캐릭터챗 소개 페이지
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs text-stone-400">
          <a href="#worldview" className="hover:text-stone-200 transition-colors">
            세계관
          </a>
          <a href="#characters" className="hover:text-stone-200 transition-colors">
            주요 인물
          </a>
          <a href="#map" className="hover:text-stone-200 transition-colors">
            작전 구역
          </a>
          <a href="#commander-shop" className="hover:text-stone-200 transition-colors">
            지휘관 특전
          </a>
          <a href="#waves" className="hover:text-stone-200 transition-colors">
            괴수 웨이브
          </a>
        </div>
      </div>
    </footer>
  );
}
