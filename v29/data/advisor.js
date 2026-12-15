/* Paul&Mark AI 교육 컨설턴트 지식 (v29). 공개 파일이므로 고객 공개 정보와 추천용 숫자만 둔다.
   숫자(w, boost)는 추천 순서 계산용 가중치이며 금액이 아니다. */
window.PNM_ADVISOR = {
  name: 'AI 교육 컨설턴트',
  brand: { en: 'Globally Connected. Locally Proven.', ko: '세계와 연결되고, 한국의 교육 현장에서 검증되다.', tag: 'We Bring Learning to Life.' },

  /* 시그니처 프로그램 (C.sigs 에 합쳐짐). own: 폴앤마크 자체 개발, partner: 글로벌 파트너십·라이선스 기반 */
  programs: {
    actteach: { name: 'ACT 교수법 (Since 2007)', line: '2007년부터 폴앤마크가 다듬어 온 참여형 교수법 · 폴앤마크 자체 개발', topic: 'teach', tags: ['교수법'], rights: 'own', color: '#60A060' },
    act: { name: 'ACT 코칭', line: '개인과 조직의 실질적인 변화를 돕는 폴앤마크 코칭 · 폴앤마크 자체 개발', topic: 'coach', tags: ['코칭'], rights: 'own', src: 'site' },
    '4mat': { name: '4MAT 교수법', line: '사람마다 배우는 방식이 다르다는 데서 출발한 학습 사이클 · 글로벌 파트너십 (About Learning, 미국)', topic: '4mat', tags: ['4MAT'], rights: 'partner' },
    '4mat_design': { name: '4MAT 교수설계', line: '학습자가 스스로 배우게 만드는 교육 설계 · 글로벌 파트너십 (About Learning, 미국)', topic: 'teach', tags: ['교수법'], rights: 'partner', color: '#60A060' },
    '4mat_plan': { name: '4MAT 기획력', line: 'Why · What · How · If 로 설득력 있게 기획하기 · 글로벌 파트너십 기반', topic: 'plan', tags: ['기획력'], rights: 'partner', color: '#F07820' },
    '4mat_comm': { name: '4MAT 커뮤니케이션', line: '상대가 받아들이는 방식에 맞춰 말하고 듣기 · 글로벌 파트너십 기반', topic: 'culture', tags: ['커뮤니케이션'], rights: 'partner', color: '#F07820' },
    '4mat_pt': { name: '4MAT 프레젠테이션', line: '청중의 질문 순서대로 설계하는 발표 · 글로벌 파트너십 기반', topic: 'plan', tags: ['프리젠테이션'], rights: 'partner', color: '#F07820' },
    '4mat_lead': { name: '4MAT 리더십', line: '구성원마다 다른 동기를 이해하고 이끄는 리더십 · 글로벌 파트너십 기반', topic: 'lead', tags: ['리더십'], rights: 'partner', color: '#B82020' },
    sim: { name: '마켓플레이스 (경영전략 시뮬레이션)', line: '경험과 시뮬레이션으로 배우는 경영, 가상 회사를 직접 경영한다 · 글로벌 라이선스 기반', topic: 'plan', tags: ['마켓플레이스'], rights: 'partner' },
    smooth: { name: '스무스 팀', line: '10년 넘게 국내 현장에서 검증된 경험 기반 팀빌딩·조직개발 · 글로벌 라이선스 기반 (핀란드)', topic: 'culture', tags: ['팀빌딩'], rights: 'partner', color: '#F07820' },
    nlp: { name: 'NLP & 뉴로세맨틱스', line: '사고·언어·행동과 의미 체계의 변화를 다루는 교육과 코칭 · 국제 전문 훈련 기반', topic: 'coach', tags: ['코칭'], rights: 'partner', color: '#3088C8' }
  },

  /* 문의 문장에서 찾는 목적. progs: 먼저 제안할 프로그램, boost: 강사별 가중치, lead: 이 목적이면 1순위 후보, brand: 브랜드 고객 취급 */
  intents: [
    { id: 'keynote', re: /명사|기조\s?강연|기조강연|키노트|keynote|초청\s?강연/i, progs: [], lead: ['koo'], boost: { koo: 8, '34': 6, Jasmine: 4, sejin: 4, '63': 4, trainer_paul: 3, shmagic: 3, trainer_hyunjin: 1.5, trainer_joe: 1 }, fmt: '특강·기조강연' },
    { id: 'samsung', re: /삼성/, kind: 'talk', need: 'keynote', progs: [], lead: ['63'], boost: { '63': 4 } },
    { id: 'keynote2', re: /명사|기조\s?강연|기조강연|키노트|keynote|초청\s?강연/i, progs: [], lead: ['34'], boost: {} },
    { id: 'comm', re: /커뮤니케이션|소통|대화법|피드백/, progs: [], lead: [], boost: { trainer_daim: 4 } },
    { id: 'impact', re: /임팩트|색다른|재미있|재밌|창의적인 강|기억에 남|강렬|행사|송년|시무식|킥오프|오프닝/i, progs: [], lead: ['shmagic'], boost: { shmagic: 8, koo: 3, trainer_paul: 1 }, fmt: '특강·행사 강연' },
    { id: 'eng', re: /영어|English|외국계|다국적|글로벌\s?(커뮤니케이션|교육|역량)|외국인\s?(직원|임직원)|해외\s?법인/i, progs: ['4mat_comm', '4mat_pt'], lead: ['31'], boost: { '31': 8, trainer_youjin: 4, trainer_paul: 1 } },
    { id: 'kidseng', re: /(어린이|청소년|초등|중고등|키즈|학생)[^.]{0,12}영어|영어[^.]{0,12}(어린이|청소년|키즈|학생)/, progs: ['4mat_comm'], lead: ['31'], boost: { '31': 8 } },
    { id: 'lux', re: /럭셔리|명품|하이엔드|luxury|부티크|리테일\s?매니저/i, progs: ['4mat_comm', 'act', 'smooth'], lead: ['trainer_joe'], brand: true, boost: { trainer_joe: 8, trainer_terry: 3, '31': 2.5, shmagic: 2, trainer_paul: 2 } },
    { id: 'brand', re: /개인\s?브랜딩|퍼스널\s?브랜딩|셀프\s?브랜딩|브랜딩/, progs: [], lead: ['trainer_insuk'], boost: { trainer_insuk: 8 } },
    { id: 'strength', re: /강점|갤럽|스트렝스|Strength/i, progs: [], lead: [], boost: { trainer_insuk: 6 } },
    { id: 'creative', re: /창의력|창의성|창의적\s?사고|New\s?Eyes|뉴\s?아이즈|아이디어\s?발상/i, progs: ['dt'], lead: ['trainer_daim'], boost: { trainer_daim: 7, '32': 1 } },
    { id: 'univ', re: /대학교|대학생|대학\s|대학$|대학\s?(교육|강의|특강|워크숍)/, progs: [], lead: [], boost: { trainer_daim: 2 } },
    { id: 'stress', re: /스트레스|번아웃|마음\s?관리|정서|힐링/i, progs: ['act'], lead: ['33'], boost: { '33': 8, sejin: 2 } },
    { id: 'speech', re: /스피치|동기\s?부여|모티베이|발표력|말하기|전달력/i, progs: ['4mat_pt'], lead: ['trainer_patrick'], boost: { trainer_patrick: 7, '32': 1.5, trainer_daim: 1 } },
    { id: 'job', re: /직무|업무\s?스킬|보고서|문서\s?작성|보고\s?스킬|비즈니스\s?문서|이메일\s?작성|일\s?잘하는/i, progs: ['4mat_plan'], lead: ['trainer_ptlinsight'], boost: { trainer_ptlinsight: 8, '32': 2 } },
    { id: 'future', re: /미래\s?교육|대학\s?혁신|교육\s?혁신|경험\s?학습|미네르바|교육\s?트렌드/i, progs: ['4mat_design', 'actteach'], lead: ['trainer_anna'], boost: { trainer_anna: 8, trainer_paul: 2, trainer_leagrow: 1 } },
    { id: 'exec', re: /임원|CEO|경영진|대표이사|C-?level|본부장|사장단/i, progs: ['act', 'nlp', '4mat_lead'], lead: ['trainer_paul'], boost: { trainer_paul: 5, trainer_patrick: 2, trainer_joe: 1, '31': 1 }, fmt: '1:1 또는 소그룹 코칭' },
    { id: 'coach', re: /코칭|코치|멘토링/, progs: ['act', 'nlp'], lead: ['trainer_paul'], boost: { trainer_daim: 2, trainer_paul: 5, trainer_patrick: 2, trainer_joe: 1.5, trainer_leagrow: 1 } },
    { id: 'ttt', re: /사내\s?강사|강사\s?양성|내부\s?강사|TTT|트레이너\s?양성/i, progs: ['ttt', 'actteach', '4mat_design'], lead: ['trainer_paul'], boost: { trainer_paul: 6, '31': 3, trainer_leagrow: 2.5, trainer_daniel: 1.5 }, fmt: '여러 회차 과정 + 강의 시연 코칭' },
    { id: 'teach', re: /교수법|강의력|강의법|교수\s?설계|교육\s?설계|참여형|교수\s?대상|교수진|대학\s?교수|교사\s?연수|교원|수업\s?설계/i, progs: ['actteach', '4mat', '4mat_design'], lead: ['trainer_paul'], boost: { trainer_paul: 6, '31': 3, trainer_leagrow: 3, trainer_daniel: 1.5, trainer_anna: 1 } },
    { id: '4mat', re: /4MAT|포맷|4맷/i, progs: ['4mat', '4mat_design', '4mat_plan', '4mat_comm'], lead: ['trainer_paul'], boost: { trainer_paul: 6, '31': 2, trainer_daniel: 2, '32': 2, trainer_joe: 1.5, trainer_terry: 1.5, trainer_patrick: 1.5 } },
    { id: 'facil', re: /러닝\s?퍼실리테이션|퍼실리테이션|퍼실리테이터/, progs: ['actteach', 'ttt'], lead: ['trainer_leagrow'], boost: { trainer_leagrow: 6, '31': 2, trainer_paul: 2 } },
    { id: 'plan', re: /기획|디자인\s?씽킹|디자인\s?싱킹|문제\s?해결|Design Thinking/i, progs: ['4mat_plan', 'dt', 'sim'], lead: ['32'], boost: { '32': 6, trainer_ptlinsight: 4, trainer_daniel: 2, trainer_patrick: 1 } },
    { id: 'ngo', re: /NGO|비영리|국제\s?사회|국제\s?협력|다문화|다양성|인권|\bUN\b|유엔|사회적\s?가치|난민/i, progs: [], lead: ['sokeel'], boost: { sokeel: 8, trainer_anna: 6, trainer_paul: 4, trainer_youjin: 2, '31': 1.5 } },
    { id: 'smb', re: /소상공인|자영업|영세|소기업|지역\s?사회|마을|전통시장/, progs: ['4mat_plan', 'sim'], lead: [], boost: { trainer_paul: 3, '32': 3, trainer_ptlinsight: 2, trainer_daniel: 1.5 } },
    { id: 'lead', re: /리더|팀장|관리자|승진|중간\s?관리/, progs: ['teamlead', '4mat_lead', 'viking', 'act'], lead: [], boost: { trainer_daniel: 1, trainer_terry: 1, '31': 1, '32': 1, trainer_paul: 1 } },
    { id: 'culture', re: /조직\s?문화|팀\s?빌딩|소통|커뮤니케이션|협업|조직\s?개발|조직\s?활성화|원팀/, progs: ['smooth', 'orgc', '4mat_comm'], lead: [], boost: { trainer_daim: 3, trainer_daniel: 1.5, trainer_terry: 1.5, '33': 1, '32': 1, trainer_paul: 1, trainer_patrick: 1 } },
    { id: 'sim', re: /마켓플레이스|시뮬레이션|경영\s?게임|Marketplace/i, progs: ['sim'], lead: [], boost: { trainer_daim: 3, trainer_daniel: 2, trainer_patrick: 2, '32': 2, trainer_terry: 1.5, '33': 1.5, trainer_paul: 1 } },
    { id: 'school', re: /교사|학교|교육청|학생|청소년|학부모/, progs: ['actteach'], lead: [], boost: { trainer_paul: 2, trainer_joe: 2, '33': 1 } }
  ],
  /* 공개 강사 분류 (카드 배지). 목록에 없으면 dflt */
  cls: {
    trainer_paul: '대표 강사',
    trainer_terry: '핵심 강사진', trainer_daniel: '핵심 강사진',
    trainer_joe: '수석 전문 강사진', trainer_patrick: '수석 전문 강사진', trainer_daim: '수석 전문 강사진',
    '32': '폴앤마크 전문 강사진', '31': '폴앤마크 전문 강사진', shmagic: '폴앤마크 전문 강사진', '33': '폴앤마크 전문 강사진',
    kimjaejun: '차세대 전문 강사진', ung: '차세대 전문 강사진', sun: '차세대 전문 강사진', trainer_yun: '차세대 전문 강사진',
    trainer_ptlinsight: '전문 파트너 강사진', trainer_youjin: '전문 파트너 강사진', trainer_leagrow: '전문 파트너 강사진', trainer_insuk: '전문 파트너 강사진', trainer_hyunjin: '전문 파트너 강사진',
    koo: '명사 및 글로벌 연사', trainer_anna: '명사 및 글로벌 연사', '34': '명사 및 글로벌 연사', Jasmine: '명사 및 글로벌 연사', sejin: '명사 및 글로벌 연사', '63': '명사 및 글로벌 연사',
    dflt: '강사·컨설턴트'
  },
  /* 카드 표시 마크 */
  legend: ['trainer_paul', 'trainer_terry', 'trainer_joe', 'trainer_patrick'],
  rec: ['trainer_daniel', '32', '31', 'trainer_daim', 'Jasmine', 'sejin', '34', '63'],
  cert4: ['trainer_paul', 'trainer_terry', 'trainer_daniel', 'trainer_joe', 'trainer_patrick', '32', '31', 'ung', 'sun', '34', 'Jasmine'],
  /* 이 목적에서는 항상 1순위 */
  first: { keynote: 'koo' },
  /* 자동 추천에서 빼는 세바시 연사 (희망 강사로 직접 고르면 표시) */
  noAuto: ['박신영'],
  /* 같은 프로그램 후보일 때 보여주는 순서 (a 가 b 보다 먼저) */
  order: [{ a: 'trainer_daniel', b: '32', when: ['actteach', 'act', '4mat', '4mat_design', '4mat_plan', '4mat_comm', '4mat_pt', '4mat_lead', 'sim', 'smooth', 'nlp'] }],
  /* 대기업·브랜드 고객 판단용 추가 단어 (기업명 목록은 app.js BIGRE) */
  bigRe: /대기업|그룹사|글로벌\s?브랜드|주요\s?브랜드|계열사/,
  /* 대기업·브랜드 고객일 때 가중치. trainer_paul 은 3순위 안에 반드시 포함 */
  big: { trainer_daim: 1.5, trainer_paul: 3, trainer_daniel: 2, '32': 2, '31': 1.5, trainer_patrick: 1.5, shmagic: 1, trainer_terry: 1 },
  /* 일반 기업교육 가중치 (학교·소상공인·NGO 문의가 아닐 때) */
  corp: { trainer_daniel: 1.5, '32': 1.5, '31': 0.5, trainer_patrick: 0.5 },
  /* 강사별: w 기본 가중치, can 직접 진행하는 시그니처 프로그램, why 목적별 공개 추천 이유(프로필 근거), next 차세대(공동 진행), off 국내 출강 확인 기간, off_note, inactive */
  people: {
    trainer_paul: { w: 3, can: ['actteach', 'act', '4mat', '4mat_design', '4mat_plan', '4mat_comm', '4mat_pt', '4mat_lead', 'sim', 'smooth', 'nlp', 'ttt', 'orgc'], flexNote: '교사·교육기관·소상공인·지역사회·NGO 등 교육 취지에 따라 강사료를 유연하게 협의해요',
      why: { _: '4MAT·교수법·코칭 분야 폴앤마크 대표 강사예요', big: '삼성·LG·SK 등 대기업과 주요 브랜드 교육·컨설팅 경험이 많아요', exec: '삼성·LG 등 대기업 리더·핵심인재 과정을 개발하고 강의했어요', coach: 'Mark Liew Coaching 인증 퍼포먼스 코치예요', ngo: '해외 교육부 교육혁신 프로젝트 컨설팅 경험이 있어요', keynote: '세바시 강연 연사예요' } },
    trainer_terry: { w: 2.5, can: ['4mat', '4mat_comm', 'sim', 'smooth', 'act'], off: [['2027-02-01', '2029-01-31']], off_note: '이 기간 국내 출강은 담당자 확인이 필요해요 (온라인·해외 교육 가능 여부도 함께 확인)',
      why: { lux: 'GUCCI, LOUIS VUITTON 등 브랜드 교육 이력이 있어요' } },
    trainer_daniel: { w: 2.5, can: ['4mat', '4mat_comm', 'sim', 'smooth', 'dt'], why: { _: '4MAT·마켓플레이스 등 폴앤마크 전문 프로그램을 진행해요', big: '삼성전자·SK하이닉스·LG에너지솔루션 등 대기업 출강 이력이 많아요' } },
    '32': { w: 2.5, can: ['4mat_plan', '4mat', 'dt', 'sim', 'smooth'], why: { plan: '기획력·디자인씽킹·4MAT 기획 과정을 진행해요', _: '기획력·디자인씽킹·비즈니스 매너 등 폭넓게 진행해요' } },
    '31': { w: 2, can: ['4mat', '4mat_comm', '4mat_lead', 'sim', 'smooth', 'dt', 'ttt'], why: { eng: '영어·글로벌 교육이 강점이에요 (영어 4MAT, 외국계 기업 리더십·이문화 워크숍)', kidseng: '어린이·청소년 영어 커뮤니케이션 교육도 진행해요', culture: '2026 포르쉐 전사 조직문화·리더십·소통 강의 이력이 있어요', lead: '2026 포르쉐 전사 조직문화·리더십·소통 강의 이력이 있어요', ttt: '사내강사 양성 과정 진행 이력이 있어요', teach: '교사들을 가르치는 4MAT 전문 강사예요', lux: 'Cartier·Richemont 등 브랜드 교육 이력이 있어요' } },
    trainer_patrick: { w: 2, can: ['sim', '4mat', 'smooth', 'act'], why: { speech: '스피치·동기부여 강의가 강점이에요', exec: 'SK그룹 신임 임원 대상 강의 이력이 있어요', coach: 'ACT 코칭 인증 코치예요' } },
    '33': { w: 1.5, can: ['4mat', 'sim', 'smooth'], why: { stress: '스트레스 관리 강의 이력이 있어요' } },
    trainer_joe: { w: 1.5, can: ['4mat', 'sim', 'smooth', 'act'], why: { lux: 'GUCCI·Cartier 등 럭셔리 브랜드 교육 프로그램을 개발하고 진행했어요', _: '세바시 강연 연사예요' }, checkNote: '실제 섭외 가능 일정은 담당자가 확인해요' },
    shmagic: { w: 1, can: [], why: { impact: '마술을 접목한 기억에 남는 강연이 강점이에요', _: '마술을 접목한 기억에 남는 강연이 강점이에요' } },
    koo: { w: 1, can: [], why: { keynote: '세바시 대표 PD, 명사 특강·기조강연 연사예요', _: '세바시 대표 PD예요' } },
    trainer_anna: { w: 1, can: [], why: { future: '미네르바대학교 글로벌 전략 이사, 미래교육·경험학습 전문가예요', ngo: '국제 NGO(LiNK) 프로그램 코디네이터 경력이 있어요', _: '미래교육·경험학습 특강 연사예요' }, checkNote: '최신 직함은 공식 프로필로 확인해요' },
    trainer_ptlinsight: { w: 1, can: [], why: { job: '보고서·기획 등 핵심 직무 스킬 전문가예요', plan: '기획·보고서 작성 전문 저서와 대기업 출강 이력이 있어요' } },
    trainer_leagrow: { w: 1, can: [], why: { facil: '국내 1호 러닝퍼실리테이션 박사예요', teach: '국내 1호 러닝퍼실리테이션 박사예요', ttt: '국내 1호 러닝퍼실리테이션 박사예요' } },
    trainer_youjin: { w: 1, can: ['dt'], why: { eng: 'SONY Korea 임원 대상 영어 커뮤니케이션 강의 이력이 있어요', ngo: '100여 개 나라 사람들과 소통해 온 커넥터예요' } },
    trainer_daim: { w: 1, can: ['sim'], pre: '前 폴앤마크 이사예요', why: { comm: '커뮤니케이션 교육이 강점이에요', culture: '커뮤니케이션 교육이 강점이에요', creative: 'New Eyes 같은 창의력 프로그램을 진행해요', coach: '코칭 교육도 진행해요', sim: '마켓플레이스 교육을 진행해요' } },
    trainer_insuk: { w: 1, why: { brand: '개인 브랜딩 교육이 대표 분야예요', strength: '강점 코칭에 강해요' } },
    '34': { w: 1, why: { keynote: '명사 특강 연사예요' } },
    Jasmine: { w: 1, why: { keynote: '명사 특강 연사예요' } },
    sejin: { w: 1, why: { keynote: '명사 특강 연사예요' } },
    '63': { w: 1, why: { keynote: '명사 특강 연사예요', samsung: '삼성 특강에서 높은 평가를 받은 명사 연사예요' }, checkNote: '일정·방식(온라인 등)은 담당자 확인' },
    trainer_hyunjin: { w: 1, why: { keynote: '명사 특강도 진행하는 강사예요' } },
    ung: { next: true }, sun: { next: true }, trainer_yun: { next: true },
    sokeel: { inactive: true }, jamie: { inactive: true }, kimjaejun: { inactive: true, next: true }
  },
  /* 사이트 프로필에 없는 강사 (공개 정보만). 형 확인 전까지 최소 정보 */
  extra: [
  ],
  txt: {
    next: '차세대 전문 강사진이에요. 폴앤마크 강사와 공동 진행으로 함께할 수 있어요',
    price: '공개 강사료는 없어요. 목적·규모·일정에 맞춰 담당자가 협의해 안내해요',
    profile: '강사 프로필 보기',
    career: '주요 경력',
    prog: '추천 프로그램',
    fmt: '예상 교육 방식',
    reqLabel: '강사에게 전달할 요청 (선택)',
    reqNote: '예산이 맞지 않아도 요청을 남겨 주시면 담당자가 강사에게 직접 전달하고 가능 여부를 확인해 드려요.',
    reqPh: '예: 교육 취지, 꼭 이 강사가 필요한 이유, 일정 조정 가능 여부'
  }
};
