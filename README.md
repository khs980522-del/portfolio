# 김호성 포트폴리오

순수 HTML, CSS, JavaScript로 만든 반응형 포트폴리오 웹사이트입니다.

- 배포 URL: https://khs980522-del.github.io/portfolio/
- 저장소: https://github.com/khs980522-del/portfolio

## 사용 기술

- HTML, CSS, JavaScript (외부 라이브러리 없음)
- GitHub REST API, Formspree
- GitHub Pages
- VS Code, Live Server

## 주요 기능

- 반응형 레이아웃 (768px, 1024px)
- 햄버거 메뉴, 다크 모드 (localStorage 저장)
- 부드러운 스크롤, 맨 위로 버튼, 스크롤 애니메이션
- 문의 폼 유효성 검사 (Formspree로 실제 메일 전송)
- GitHub 저장소 목록 표시 (로딩, 성공, 에러, 빈 상태)

## 기준값

| 기능 | 값 |
|---|---|
| 상단 메뉴 배경 변경 | 스크롤 60px 이상 |
| 맨 위로 버튼 표시 | 스크롤 300px 이상 |
| 스크롤 애니메이션 threshold | 0.2 |

## 이벤트 → 상태 → 화면 흐름

| 이벤트 | 상태 | 화면 업데이트 |
|---|---|---|
| 테마 버튼 클릭 | `theme` | `renderTheme()` |
| 페이지 열기, 재시도 클릭 | `projects` | `renderProjects()` |
| 폼 입력, 제출 | `errors` | `renderErrors()` |

## 폴더 구조

```
portfolio
├── index.html
├── css/style.css
├── js/main.js
└── images/
```

## 스크린샷

### 데스크톱
![데스크톱 화면](images/screenshots/desktop.png)

### 모바일
![모바일 화면](images/screenshots/mobile.png)

### 다크 모드
![다크 모드 화면](images/screenshots/dark.png)