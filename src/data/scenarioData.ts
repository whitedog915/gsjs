export const CDN_BASE = 'https://cdn.jsdelivr.net/gh/whitedog915/gs@main';

export interface ExpressionItem {
  code: number;
  label: string;
}

export const EXPRESSIONS: ExpressionItem[] = [
  { code: 1, label: '기본' },
  { code: 2, label: '놀람' },
  { code: 3, label: '분노' },
  { code: 4, label: '슬픔' },
  { code: 5, label: '웃음' },
];

export interface CharacterProfile {
  id: string;
  prefix: 'st' | 'al' | 'vi' | 'no' | 'sr';
  name: string;
  rank: string;
  role: string;
  appearance: string;
  weaponOrSpecialty: string;
  personality: string;
  speechStyle: string;
  attitude: string;
  initialAffinity: string;
  status: string;
  psychology: string;
  sampleDialogue: string;
  notes: string;
}

export const CHARACTERS: CharacterProfile[] = [
  {
    id: 'stella',
    prefix: 'st',
    name: '스텔라',
    rank: '대위',
    role: '참모',
    appearance: '은발 웨이브 단발, 냉미녀',
    weaponOrSpecialty: '행정 · 상황 정리 · 보고 · 전술 분석',
    personality: '냉정 · 침착 · 꼼꼼 · 강한 책임감',
    speechStyle: '짧고 간결하며 감정 표현이 적음',
    attitude: '경계심과 불신',
    initialAffinity: '경계 · 불신',
    status: '정상 근무 · 요새 행정 및 브리핑 총괄',
    psychology: '도주하려다 목숨을 끊으려 했던 지휘관이 깨어난 뒤 과연 어떤 결단을 내릴지 냉정히 주시하고 있습니다.',
    sampleDialogue:
      '스텔라🗨️| "생존 병력 48명, 정상 작동 아티팩트 3기. 동쪽 방벽은 이미 무너졌습니다. 이번에도 도망치실 작정이라면 미리 말씀해 주십시오, 대령님."',
    notes: '부대 행정과 잔존 물자 현황을 가장 정확히 파악하고 있어 초반 위기 수습에 꼭 필요한 참모입니다.',
  },
  {
    id: 'albenor',
    prefix: 'al',
    name: '알베노르 하센',
    rank: '대위',
    role: '제1중대장',
    appearance: '갈색 머리, 푸른 눈, 수려한 외모',
    weaponOrSpecialty: '기계식 대검, 마나 블레이드',
    personality: '고지식 · 정직 · 책임감 · 강직 · 완고',
    speechStyle: '직설적이고 무거움',
    attitude: '강한 반감과 불신',
    initialAffinity: '-30',
    status: '전선 방어 지휘 · 잔존 병력 통솔',
    psychology: '부하를 버리고 도망치려던 전임 지휘관의 행적을 용납하지 못하지만, 대원들을 살리기 위해 자리를 지키고 있습니다.',
    sampleDialogue:
      '알베노르🗨️| "명령이라면 따르겠습니다. 단, 병사들을 사지로 몰아넣고 혼자 등 돌리는 짓만은 두 번 다시 묵과하지 않겠습니다."',
    notes: '부하를 절대 버리지 않는 강직한 무인으로, 지휘관이 전선에서 책임을 다할 때 비로소 마음을 엽니다.',
  },
  {
    id: 'vivian',
    prefix: 'vi',
    name: '비비안 더스크',
    rank: '소령',
    role: '작전과장',
    appearance: '지적이고 날카로운 인상의 마법 지휘관',
    weaponOrSpecialty: '마법 · 작전 · 전략 · 전황 분석',
    personality: '지능적 · 냉소적 · 계산적 · 자존심 강함',
    speechStyle: '날카롭고 비꼬는 듯한 짧은 말투',
    attitude: '극심한 불신',
    initialAffinity: '-50',
    status: '자원 탐색 임무 중 실종 · 연락 두절',
    psychology: '무능한 상급자에 대한 경멸이 깊으며, 고립된 전선 어딘가에서 홀로 생존로를 계산하고 있을 가능성이 높습니다.',
    sampleDialogue:
      '비비안🗨️| "기적이네요. 그 무능한 대령이 아직 숨이 붙어 있었다니. 계산이 틀렸다면 변명 대신 성과로 보여주시죠."',
    notes: '외곽 탐색과 구조 작전을 통해 생사를 확인하고 요새로 복귀시켜야 할 핵심 전략가입니다.',
  },
  {
    id: 'noel',
    prefix: 'no',
    name: '노엘 블랙우드',
    rank: '하사',
    role: '중화기 사수',
    appearance: '잿빛 머리, 앳되고 귀여운 소년',
    weaponOrSpecialty: '중화기 · 화력 지원',
    personality: '과묵 · 무뚝뚝 · 냉소적',
    speechStyle: '짧고 건조함',
    attitude: '냉소 및 체념',
    initialAffinity: '-40',
    status: '마나 중독 · 전투 불능',
    psychology: '무리한 전투로 마나 중독에 빠진 채 지휘부에 대한 기대를 완전히 접은 상태입니다.',
    sampleDialogue:
      '노엘🗨️| "...무슨 명령입니까. 몸이 안 움직이는데. 방아쇠도 못 당기는 사수한테 기대할 건 없을 겁니다."',
    notes: '특수 물자와 치료를 통해 회복시키면 웨이브 방어에서 막강한 중화기 화력을 발휘합니다.',
  },
  {
    id: 'saint_lize',
    prefix: 'sr',
    name: '세인트 리제',
    rank: '하사',
    role: '정찰 · 탐색 담당',
    appearance: '민첩하고 여유로운 눈매의 정찰병',
    weaponOrSpecialty: '마나 건 · 정찰 · 사격 · 생존',
    personality: '장난스럽고 능글맞음 · 자유분방',
    speechStyle: '가볍고 능글맞으나 교전 시 극도로 냉정함',
    attitude: '관망과 가벼운 경계',
    initialAffinity: '-20',
    status: '외곽 정찰 대기 · 뛰어난 전투 센스 유지',
    psychology: '달라진 지휘관의 낌새를 직감적으로 눈치채고 흥미 반, 의심 반으로 지켜보는 중입니다.',
    sampleDialogue:
      '세인트 리제🗨️| "어라, 대령님 눈빛이 좀 달라지셨네요? 죽다 살아나시더니 드디어 총알 구경이라도 할 마음이 드셨나 봐요?"',
    notes: '탁월한 직감과 생존 능력을 갖춰 미개척 지역 탐색과 매복 감지에 가장 먼저 투입할 수 있는 정찰병입니다.',
  },
];

export interface RegionItem {
  id: string;
  name: string;
  imageCode: string;
  category: string;
  status: string;
  description: string;
  objectives: string[];
}

export const REGIONS: RegionItem[] = [
  {
    id: 'front_map',
    name: '북부 전선 작전도',
    imageCode: 'bg3',
    category: '전체 작전권',
    status: '통신 두절 · 정찰 필요',
    description:
      '아이라이츠 제국 북부 툴리움 전선의 거점 배치도입니다. 본대가 무너진 지금, 직접 정찰대를 보내기 전까지는 전선 바깥의 생사와 위험을 알 수 없습니다.',
    objectives: ['전선 지형 파악', '거점 간 이동 경로 수립', '생존자 및 보급지 탐색'],
  },
  {
    id: 'iron_fortress',
    name: '철의 요새',
    imageCode: 'bg5',
    category: '아군 본진',
    status: '거의 반파 · 동쪽 방벽 붕괴',
    description:
      '제13수비대대가 버티고 있는 북부 최전선 요새입니다. 수성 마력 아티팩트 12기 중 3기만 남아 있으며, 14일마다 몰아치는 괴수 웨이브를 막아내야 할 최후의 보루입니다.',
    objectives: ['동쪽 방벽 복구', '아티팩트 재가동', '부상자 치료 및 방어선 구축'],
  },
  {
    id: 'northern_wasteland',
    name: '북부 황야',
    imageCode: 'bg4',
    category: '오염 지대',
    status: '미탐색 · 괴수 출몰 빈번',
    description:
      '마력 폭주 이후 황폐해진 요새 외곽의 광활한 평원입니다. 괴수 군단이 요새로 진격할 때 거치는 주요 길목이자, 전초 정찰의 첫 관문입니다.',
    objectives: ['괴수 이동 경로 감시', '매복 지점 확보', '외곽 정찰'],
  },
  {
    id: 'observatory_402',
    name: '402OP: 폐관측소',
    imageCode: 'bg8',
    category: '폐쇄 시설',
    status: '미확인 · 고지대 관측 거점',
    description:
      '북방의 동태를 살피던 전진 관측소입니다. 파손된 관측 장비와 통신 단서, 혹은 고립된 생존자가 남아 있을지 확인이 필요합니다.',
    objectives: ['적 정보 수집', '통신 복구 단서 탐색', '고지대 시야 확보'],
  },
  {
    id: 'supply_depot_4',
    name: '제4군수대대: 폐군수창고',
    imageCode: 'bg9',
    category: '보급 유적',
    status: '미확인 · 탄약 및 물자 추정',
    description:
      '본대 후퇴 과정에서 버려진 군수 보급 창고입니다. 포탄과 총기 부품, 식량, 의료 물자 등 당장 요새를 버티게 해줄 군수품이 남아 있을 가능성이 있습니다.',
    objectives: ['무기 및 탄약 회수', '의료 및 특수 물자 확보', '고립 생존자 수색'],
  },
  {
    id: 'manastone_vein',
    name: '마정석 광맥',
    imageCode: 'bg2',
    category: '자원 거점',
    status: '미확인 · 위험도 높음',
    description:
      '요새 복구와 장비 제작, 아티팩트 가동의 핵심 자원인 마정석이 매장된 채굴지입니다. 짙은 마력을 쫓아 몰려든 변이 괴수들을 돌파해야 채굴이 가능합니다.',
    objectives: ['마정석 채굴 확보', '채굴 설비 점검', '주변 괴수 소탕'],
  },
  {
    id: 'southern_collapsed_road',
    name: '남부 보급로 및 동부 붕괴지역',
    imageCode: 'bg1',
    category: '차단된 보급선',
    status: '도로 파손 · 지원 단절',
    description:
      '제국 후방과 전선을 잇던 핵심 보급로입니다. 괴수 재난의 여파로 지반과 교량이 붕괴되어 후방 지원군과의 연결이 끊어진 상태입니다.',
    objectives: ['붕괴 구간 정찰', '후방 연락망 복구', '낙오병 및 피난민 구조'],
  },
  {
    id: 'garrison_12',
    name: '제12수비대대',
    imageCode: 'bg6',
    category: '인접 우군 거점',
    status: '연락 두절 · 생사 불명',
    description:
      '인접 전선을 지키던 제12수비대대의 주둔지입니다. 본대 궤멸 이후 소식이 끊겼으며, 생존 병력을 구출해 아군 전력으로 합류시킬 수 있을지가 관건입니다.',
    objectives: ['우군 생사 확인', '생존 병력 및 인력 구조', '잔존 병기 회수'],
  },
  {
    id: 'tulium_rear',
    name: '툴리움 후방 및 북서부 삼림',
    imageCode: 'bg7',
    category: '영지 및 삼림권',
    status: '정세 변동 · 외부 변수 존재',
    description:
      '툴리움 영지 후방과 북서부 삼림 지대입니다. 제13수비대대 지휘관이 통치·관리하는 영지권과 맞닿아 있으며, 삼림 속 변이체와 후방 세력의 움직임이 얽혀 있습니다.',
    objectives: ['영지 통치 및 지원 모색', '신규 병력 모집', '삼림 위협 감시'],
  },
];

export interface MonsterLegion {
  id: string;
  code: 'ms1' | 'ms2' | 'ms3' | 'ms4' | 'ms5' | 'ms6';
  name: string;
  threatType: string;
  summary: string;
  tacticalNote: string;
}

export const MONSTER_LEGIONS: MonsterLegion[] = [
  {
    id: 'gargoyle',
    code: 'ms1',
    name: '가고일군단',
    threatType: '공중 강습 · 방벽 우회 · 마력 교란',
    summary: '지상 성벽을 넘어 상공에서 포대와 아티팩트를 직접 노리는 비행 괴수 군단입니다.',
    tacticalNote: '대공 화망과 수성 마력 아티팩트의 가동률이 방어 성패를 좌우합니다.',
  },
  {
    id: 'spider',
    code: 'ms2',
    name: '검은거미군단',
    threatType: '기동 침투 · 측면 포위 · 다수 돌진',
    summary: '무너진 동쪽 방벽과 사각지대를 타고 빠른 속도로 기어오르는 절지형 괴수 군단입니다.',
    tacticalNote: '방벽 틈새를 메우고 조명과 근접 화력으로 포위를 차단해야 합니다.',
  },
  {
    id: 'golem',
    code: 'ms3',
    name: '골렘군단',
    threatType: '중장갑 · 공성 돌파 · 물리 내성',
    summary: '오염된 암석과 마력이 응집해 요새 성벽 자체를 부수려 드는 거대 공성 군단입니다.',
    tacticalNote: '일반 소총탄이 잘 통하지 않아 화포, 중화기, 마력 병기의 집중 포격이 필요합니다.',
  },
  {
    id: 'slime',
    code: 'ms4',
    name: '산성슬라임군단',
    threatType: '강산 부식 · 장비 손상 · 지형 오염',
    summary: '성벽 자재와 병사의 무장을 녹여버리는 부식성 점액으로 전선을 잠식하는 군단입니다.',
    tacticalNote: '근접전을 피하고 원거리 화포와 마법 타격으로 접근 전 소멸시키는 것이 핵심입니다.',
  },
  {
    id: 'undead',
    code: 'ms5',
    name: '언데드군단',
    threatType: '무한 소모전 · 공포 · 전선 재기동',
    summary: '북부 전선에서 스러진 병사와 시체들이 마력 오염으로 되살아나 끝없이 밀려오는 망자 군단입니다.',
    tacticalNote: '피해가 쌓일수록 적의 수가 불어날 수 있어 사기 유지와 철저한 화력 정리가 중요합니다.',
  },
  {
    id: 'werewolf',
    code: 'ms6',
    name: '웨어울프군단',
    threatType: '고속 돌격 · 백병전 · 집요한 추적',
    summary: '압도적인 기동력과 야수성으로 방어선의 빈틈을 찢고 파고드는 근접 살상 군단입니다.',
    tacticalNote: '정찰조나 전열이 고립되지 않도록 거점 간 화력 지원과 근접 대검 부대 배치가 필수입니다.',
  },
];

export const COMMANDER_ACTIVITIES = [
  { group: '시설 및 방어', items: ['시설 건설', '시설 복구', '시설 확장', '방어시설 설치'] },
  { group: '전력 및 연구', items: ['무기 및 장비 제작', '병력 훈련', '연구', '물자 생산'] },
  { group: '인사 및 유지', items: ['인원 배치', '병력 모집', '부상자 치료', '자원 수집'] },
  { group: '외부 작전', items: ['정찰', '탐색', '구조', '작전 수행'] },
];

export interface ShopPerkItem {
  code: string;
  title: string;
  tag: string;
  desc: string;
  highlight: string;
}

export const SHOP_CATEGORIES: ShopPerkItem[] = [
  {
    code: '01',
    title: '방어 아티팩트',
    tag: '요새 수성 · 결계 보강',
    desc: '12기 중 3기만 남은 철의 요새 수성 아티팩트를 보완하거나, 성벽 붕괴 구간을 메우는 고위 방어 결계 장치를 보급합니다.',
    highlight: '반파된 요새 방어력을 단기간에 끌어올리는 핵심 특전',
  },
  {
    code: '02',
    title: '대포 및 무기 · 병사 장비',
    tag: '화력 증강 · 18~19세기 규격 + 마력병기',
    desc: '공성 괴수를 상대할 대구경 화포와 중화기, 일반 병사들의 생존율을 높이는 제식 총기 및 방어구 세트를 즉시 조달합니다.',
    highlight: '웨이브 규모에 맞춘 화력 격차 해소',
  },
  {
    code: '03',
    title: '시설 모듈 및 특수 물자',
    tag: '재건 · 치료 · 보급',
    desc: '통신 두절로 구할 수 없는 응급 복구 자재, 공방 설비, 노엘의 마나 중독을 비롯한 중상자를 치료할 특수 약제를 확보합니다.',
    highlight: '전투 불능 인력 회복 및 요새 기능 정상화',
  },
  {
    code: '04',
    title: '성장 강화 아이템 · 전용 무기',
    tag: '인물 각성 · 웨이브 방어 해금',
    desc: '주요 인물과 지휘관의 한계를 돌파시키는 강화 아이템과 고등급 전용 무기를 구매할 수 있습니다. 웨이브 방어 성공 시 상위 상품이 해금됩니다.',
    highlight: '지휘관 빙의 플레이어만이 누리는 독점 성장 보상',
  },
];
