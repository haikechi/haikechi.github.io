# WOO HEEWON Portfolio

HTML · CSS · JavaScript만으로 만든 포트폴리오 사이트예요. 설치할 것 없이 바로 열 수 있어요.

## 열어보기 (VS Code)

1. VS Code에서 **파일 → 폴더 열기**로 이 `portfolio` 폴더를 열어요.
2. 확장(Extensions)에서 **Live Server**를 설치해요.
3. `index.html`을 우클릭하고 **Open with Live Server**를 누르면 브라우저에서 열려요.
   저장할 때마다 자동으로 새로고침돼요.

> Live Server 없이 `index.html`을 더블클릭해서 열어도 동작해요.

## 폴더 구조

```
portfolio/
├─ index.html      메인 (WORK / PERSONAL 목록)
├─ detail.html     상세페이지 (detail.html?id=work-1 처럼 열림)
├─ about.html      소개 페이지 A안 (세로 사진 + 이력 표)
├─ about-b.html    소개 페이지 B안 (큰 문장 + 가로 사진 + 3단 이력)
├─ css/style.css   디자인
├─ js/data.js      ★ 프로젝트 내용 — 여기만 고치면 돼요
├─ js/common.js    공통 기능 (헤더, 스크롤 효과)
├─ js/home.js      메인 목록 그리기
├─ js/detail.js    상세페이지 그리기
└─ images/         작업 이미지 넣는 곳
```

## 작업물 추가하기

1. 이미지를 `images/` 폴더에 넣어요. (예: `images/brand-thumb.jpg`)
2. `js/data.js`의 `PROJECTS` 안에 하나를 복사해서 붙여넣고 내용을 바꿔요.

```js
{
  id: "work-4",                 // 주소에 쓰이는 이름 (겹치면 안 돼요)
  category: "work",             // "work" = 업무 작업, "personal" = 개인 작업
  title: "프로젝트 제목",
  subtitle: "Project subtitle",
  description: "2~3줄 소개",
  thumbnail: "images/brand-thumb.jpg",   // 메인 썸네일
  cover: "images/brand-cover.jpg",       // 상세페이지 맨 위 큰 이미지
  blocks: [                               // 생략하면 기본 구성이 들어가요
    { type: "wide", src: "images/brand-01.jpg" },
    { type: "pair", src: ["images/brand-02.jpg", "images/brand-03.jpg"] },
    { type: "statement", text: "컨셉 한 문장", sub: "Key message" },
    { type: "bleed", src: "images/brand-04.jpg" },
    { type: "triple", src: ["images/a.jpg", "images/b.jpg", "images/c.jpg"] },
  ],
},
```

이미지 경로를 비워두면(`""`) 회색 자리표시가 나와요.

## 자주 바꾸는 곳

- **소개 페이지**: `about.html`에서 글자를 바로 고치면 돼요. 이력 항목은 `<li>` 한 줄을 복사해서 늘려요.
- **프로필 사진**: `images/profile.jpg`로 넣고 `about.html`의 안내 주석대로 바꿔요.

- **히어로 문구**: `index.html`의 `PORTFOLIO`, `한 줄 소개 문구를 입력하세요`
- **이메일 / SNS 링크**: 두 HTML 파일의 `<footer>` 안 `href="#"`
- **히어로 그라데이션 색**: `css/style.css` 맨 위 `--blob-1`, `--blob-2`, `--blob-3`

## 소개 페이지 A안 / B안 고르기

지금 메뉴의 About은 A안(`about.html`)으로 연결돼요. B안을 쓰려면 `about.html`을 지우고 `about-b.html`의 이름을 `about.html`로 바꾸면 돼요.
