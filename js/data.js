/* =========================================================
   프로젝트 데이터 — 작업물을 추가/수정할 때는 이 파일만 고치면 됩니다.
   ---------------------------------------------------------
   id          : 주소에 쓰이는 고유 이름 (영문, 숫자, - 만)  → detail.html#work-1
   category    : "work" (업무로 진행한 작업) | "personal" (개인 작업)
   title       : 프로젝트 제목
   subtitle    : 제목 아래 작은 영문/부제
   description : 2~3줄 소개
   thumbnail   : 메인 썸네일 이미지 경로 (비워두면 회색 자리표시)
   cover       : 상세페이지에 크게 보여줄 원본 이미지 (잘리지 않고 원래 비율 그대로)
   blocks      : (선택) 원본 아래에 이어서 보여줄 이미지들. 비워두면 원본 한 장만 나와요
     { type: "image",     src: "" }                       → 원본 비율 그대로 한 장 (full: true 를 붙이면 본문 너비에 꽉 맞춤)
     { type: "row",       src: ["", ""], ratio: [가로/세로, …] } → 여러 장을 높이 맞춰 한 줄로 (잘림 없음)
     { type: "wide",      src: "" }                       → 와이드 이미지 1장
     { type: "pair",      src: ["", ""] }                 → 2단 이미지
     { type: "triple",    src: ["", "", ""] }             → 3단 이미지
     { type: "bleed",     src: "" }                       → 화면 끝까지 꽉 찬 이미지
     { type: "statement", text: "", sub: "" }             → 컨셉 한 문장
   이미지는 images/ 폴더에 넣고 "images/파일이름.jpg" 처럼 적으면 됩니다.
   ========================================================= */

// 상세페이지 기본 구성: 원본 한 장만 (추가 이미지는 각 프로젝트의 blocks 에 적어요)
const DEFAULT_BLOCKS = [];

const PROJECTS = [
  // ---------- WORK : 업무로 진행한 작업 ----------
  {
    id: "work-1",
    category: "work",
    title: "하늘을 헤엄치는 가오리",
    subtitle: "Mantas in the Sky",
    description: "파스텔빛 하늘을 유영하는 가오리와 비눗방울을 그린 일러스트. 테두리 장식까지 하나의 정사각 프레임으로 디자인한 작업",
    thumbnail: "images/work-01.jpg",
    cover: "images/full/work-01.jpg",
    blocks: [
      { type: "row", src: ["images/full/work-01-circle.jpg", "images/full/work-01-card.jpg"], ratio: [1.0, 0.714] },
    ],
  },
  {
    id: "work-2",
    category: "work",
    title: "도쿄타워의 밤",
    subtitle: "Tokyo Tower at Night",
    description: "빌딩 사이로 붉게 빛나는 도쿄타워와 퇴근길 거리의 분주한 공기를 함께 담은 사진 작업",
    thumbnail: "images/work-02.jpg",
    cover: "images/full/work-02.jpg",
  },
  {
    id: "work-3",
    category: "work",
    title: "높은 곳에서 본 도시",
    subtitle: "City from Above",
    description: "맑은 오후, 고층 빌딩 사이로 휘어지는 고가도로를 내려다본 사진 작업",
    thumbnail: "images/work-03.jpg",
    cover: "images/full/work-03.jpg",
  },

  // ---------- PERSONAL : 개인 작업 ----------
  {
    id: "personal-1",
    category: "personal",
    title: "Hold Your Breath",
    subtitle: "Call of Cthulhu Fanmade Scenario",
    description: "크툴루의 부름 팬메이드 시나리오 포스터. 연기처럼 번지는 캘리그래피와 글리치 라인으로 긴장감을 표현한 작업",
    thumbnail: "images/work-04.jpg",
    cover: "images/full/work-04.jpg",
  },
  {
    id: "personal-2",
    category: "personal",
    title: "情景",
    subtitle: "一期一会の瞬間",
    description: "평생 단 한 번뿐인 순간을 주제로 한 포스터. 물결과 레코드판을 겹쳐 지나가는 시간의 울림을 담은 작업",
    thumbnail: "images/work-05.jpg",
    cover: "images/full/work-05.jpg",
  },
  {
    id: "personal-3",
    category: "personal",
    title: "빛의 거리",
    subtitle: "Street of Lanterns",
    description: "붉은 전통 건물 사이를 가득 채운 등불 장식을 올려다본 사진 작업",
    thumbnail: "images/work-06.jpg",
    cover: "images/full/work-06.jpg",
  },

  // ---------- 추가한 작업 ----------
  {
    id: "project-7",
    category: "personal",
    title: "아치와 덩굴",
    subtitle: "Arches & Vines Pattern",
    description: "기둥과 아치, 덩굴과 별을 엮어 만든 반복 패턴. 푸른 단색 드로잉으로 고전적인 벽지 느낌을 낸 작업",
    thumbnail: "images/work-07.jpg",
    cover: "images/full/work-07.jpg",
  },
  {
    id: "project-8",
    category: "personal",
    title: "구름 위의 고래",
    subtitle: "Whales above the Clouds",
    description: "열기구와 풍선 사이를 헤엄치는 고래들을 둥근 구도 안에 담은 일러스트 작업",
    thumbnail: "images/work-08.jpg",
    cover: "images/full/work-08.jpg",
    blocks: [
      { type: "image", src: "images/full/work-08-card.jpg" },
    ],
  },
  {
    id: "project-9",
    category: "personal",
    title: "분홍빛 열기구",
    subtitle: "Pink Balloon Sky",
    description: "노을빛 하늘을 메운 열기구와 그 사이를 나는 고래, 가오리를 그린 일러스트 작업",
    thumbnail: "images/work-09.jpg",
    cover: "images/full/work-09.jpg",
    blocks: [
      { type: "image", src: "images/full/work-09-circle.jpg" },
    ],
  },
  {
    id: "project-10",
    category: "personal",
    title: "등대가 있는 마을",
    subtitle: "Lighthouse Village",
    description: "줄무늬 등대와 알록달록한 집, 바다를 단순한 도형과 파스텔 색으로 표현한 일러스트 작업",
    thumbnail: "images/work-10.jpg",
    cover: "images/full/work-10.jpg",
  },
  {
    id: "project-11",
    category: "personal",
    title: "노을 무렵",
    subtitle: "At Dusk",
    description: "노을 지는 하늘 아래 나란히 선 두 인물을 그린 캐릭터 일러스트 작업",
    thumbnail: "images/work-11.jpg",
    cover: "images/full/work-11.jpg",
  },
  {
    id: "project-12",
    category: "personal",
    title: "눈 내리는 거리",
    subtitle: "Snowy Street",
    description: "가로등과 나뭇가지 위로 눈이 내리는 거리를 푸른 단색 질감으로 표현한 가로형 작업",
    thumbnail: "images/work-12.jpg",
    cover: "images/full/work-12.png",
  },
  {
    id: "project-13",
    category: "personal",
    title: "Aetheria",
    subtitle: "Eau de Parfum Package",
    description: "이오니아식 기둥머리를 뚜껑으로 삼은 향수 패키지 디자인. 고전 건축 모티프와 네이비 라벨로 브랜드의 분위기를 잡은 작업",
    thumbnail: "images/work-13.jpg",
    cover: "images/full/work-13.jpg",
    blocks: [
      { type: "image", src: "images/full/work-13-boxes.jpg", full: true },
      { type: "image", src: "images/full/work-13-bag-box.jpg", full: true },
      { type: "row", src: ["images/full/work-13-letter-set.jpg", "images/full/work-13-envelope.jpg"], ratio: [1.511, 0.955] },
    ],
  },
];

const CATEGORY_LABEL = { work: "업무 작업", personal: "개인 작업" };
