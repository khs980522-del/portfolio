// 햄버거 메뉴
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('nav');
const navLinks = document.querySelectorAll('nav a');

menuButton.addEventListener('click', () => {
  nav.classList.toggle('active');
});

// 메뉴를 고르면 닫기
navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('active');
  });
});

// 다크 모드
const themeButton = document.querySelector('.theme-toggle');

// 상태: 저장된 값이 있으면 그걸 쓰고, 없으면 light
let theme = localStorage.getItem('theme') || 'light';

// 화면 업데이트: 상태대로 보여주기
const renderTheme = () => {
  document.documentElement.setAttribute('data-theme', theme);
  themeButton.textContent = theme === 'dark' ? '☀️' : '🌙';
};

// 이벤트: 클릭하면 상태를 바꾸고 저장한 뒤 다시 그리기
themeButton.addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('theme', theme);
  renderTheme();
});

renderTheme(); // 처음 열렸을 때 한 번 실행

// 스크롤: 상단 메뉴 색, 맨 위로 버튼
const header = document.querySelector('header');
const topButton = document.querySelector('.top-button');

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY >= 60);
  topButton.classList.toggle('show', window.scrollY >= 300);
});

topButton.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// 스크롤 애니메이션
const sections = document.querySelectorAll('section:not(#hero)');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

sections.forEach((section) => {
  section.classList.add('reveal');
  observer.observe(section);
});

// 폼 검증
const form = document.querySelector('#contact-form');
const successMessage = document.querySelector('#form-success');
const fields = ['name', 'email', 'message'];
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// 상태: 칸마다 어떤 에러가 있는지
let errors = {};

// 입력값 꺼내기
const getValues = () => Object.fromEntries(new FormData(form));

// 검사하기
const validate = ({ name, email, message }) => {
  const result = {};

  if (!name.trim()) result.name = '이름을 입력해 주세요.';

  if (!email.trim()) result.email = '이메일을 입력해 주세요.';
  else if (!emailPattern.test(email.trim())) result.email = '이메일 형식이 올바르지 않습니다.';

  if (!message.trim()) result.message = '메시지를 입력해 주세요.';

  return result;
};

// 화면 업데이트
const renderErrors = () => {
  fields.forEach((field) => {
    document.querySelector(`#${field}-error`).textContent = errors[field] || '';
  });
};

// 폼 전송
const FORM_URL = 'https://formspree.io/f/mjyrpakg';
const submitButton = form.querySelector('button[type="submit"]');
const sendMessages = {
  idle: '',
  sending: '보내는 중...',
  success: '메시지를 보냈습니다. 감사합니다!',
  error: '전송하지 못했습니다. 잠시 후 다시 시도해 주세요.',
};

// 상태: idle / sending / success / error
let sendStatus = 'idle';

// 화면 업데이트
const renderSendStatus = () => {
  successMessage.textContent = sendMessages[sendStatus];
  successMessage.classList.toggle('fail', sendStatus === 'error');
  submitButton.disabled = sendStatus === 'sending';
};

// 이벤트 1: 보내기를 눌렀을 때
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  errors = validate(getValues());
  sendStatus = 'idle';
  renderErrors();
  renderSendStatus();

  if (Object.keys(errors).length > 0) return;

  sendStatus = 'sending';
  renderSendStatus();

  try {
    const response = await fetch(FORM_URL, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) throw new Error(`전송 실패: ${response.status}`);

    sendStatus = 'success';
    form.reset();
  } catch (error) {
    console.error(error);
    sendStatus = 'error';
  }

  renderSendStatus();
});

// 이벤트 2: 글자를 입력할 때마다 그 칸만 다시 검사
form.addEventListener('input', (event) => {
  const { name } = event.target;
  successMessage.textContent = '';
  errors[name] = validate(getValues())[name];
  renderErrors();
});

// GitHub 프로젝트
const USERNAME = 'khs980522-del';
const projectList = document.querySelector('#project-list');

// 상태: loading / success / error
let projects = { status: 'loading', repos: [] };

// 저장소 하나를 카드 하나로
const createCard = ({ name, description, language, stargazers_count, html_url }) => `
  <article class="card">
    <h3>${name}</h3>
    <p>${description}</p>
    <p>${language || '기타'} · ⭐ ${stargazers_count}</p>
    <a href="${html_url}">GitHub에서 보기</a>
  </article>
`;

// 화면 업데이트: 상태대로 보여주기
const renderProjects = () => {
  const { status, repos } = projects;

  if (status === 'loading') {
    projectList.innerHTML = '<p class="status">로딩 중...</p>';
  } else if (status === 'error') {
    projectList.innerHTML = `
      <div class="status">
        <p>프로젝트를 불러올 수 없습니다</p>
        <button type="button" class="retry-button">다시 시도</button>
      </div>
    `;
    document.querySelector('.retry-button').addEventListener('click', loadProjects);
  } else if (repos.length === 0) {
    projectList.innerHTML = '<p class="status">표시할 프로젝트가 없습니다</p>';
  } else {
    projectList.innerHTML = repos.map(createCard).join('');
  }
};

// API 요청하기
const loadProjects = async () => {
  projects = { status: 'loading', repos: [] };
  renderProjects();

  try {
    const response = await fetch(`https://api.github.com/users/${USERNAME}/repos`);
    if (!response.ok) throw new Error(`요청 실패: ${response.status}`);

    const data = await response.json();
    // 설명이 있는 저장소만 남기기
    const repos = data.filter((repo) => repo.description);
    projects = { status: 'success', repos };
  } catch (error) {
    console.error(error);
    projects = { status: 'error', repos: [] };
  }

  renderProjects();
};

loadProjects();

