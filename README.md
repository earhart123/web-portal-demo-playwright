# web-portal-demo-playwright

## 프로젝트 소개

#### 웹 포털 계정/보안 영역 UI 테스트 자동화 프로젝트 (Playwright TypeScript)

이 프로젝트는 [web-portal-demo-selenium](https://github.com/earhart123/web-portal-demo-selenium)에서 시작한 자동화 프레임워크를
**Selenium(Java) → Playwright(TypeScript)** 로 마이그레이션한 결과물입니다.

---

## 마이그레이션 배경

Selenium 프로젝트에서 다음 한계를 경험했습니다.

| 항목 | Selenium 프로젝트 | Playwright 프로젝트 |
|------|-------------------|---------------------|
| CI 환경 실행 | ChromeDriver 세션 생성 실패 → 전체 테스트 실패 | `--with-deps` 한 줄로 CI 완전 통과 |
| 대기 처리 | `WebDriverWait` 명시적 설정 필요 | 기본 auto-wait 내장 |
| 셀렉터 전략 | CSS nth-child, ID 혼용 | `data-qa` 속성 기반으로 통일 |
| 언어/생태계 | Java + Gradle | TypeScript + npm (직방 실무 스택) |

---

## 적용 기술

| 기술 | 설명 |
| --- | --- |
| TypeScript | 테스트 코드 작성 언어 |
| Playwright | 브라우저 자동화 (Chromium) |
| Page Object Model | 페이지 요소를 클래스로 분리해 유지보수성 확보 |
| GitHub Actions (CI) | Push 시 자동 테스트 실행 → **CI green** |
| JUnit XML / HTML Report | 테스트 결과 리포트 생성 |

---

## 테스트 시나리오 (총 12 TC)

### 로그인 시나리오 (4 TC)
- 로그인 페이지 접속 및 타이틀 확인
- 로그인 폼 UI 요소 노출 확인
- 잘못된 이메일/비밀번호로 로그인 시 오류 메시지 노출
- 회원가입 섹션 UI 노출 확인

### 회원가입 시나리오 (3 TC)
- 회원가입 폼 입력 후 약관 동의 페이지로 이동 확인
- 회원가입 정보 입력 폼 필수 요소 노출 확인
- 생성 버튼 및 뉴스레터 옵션 노출 확인

### 계정 접근 및 내비게이션 시나리오 (5 TC)
- 홈 페이지 접속 및 로고·내비게이션 확인
- 내비게이션 바 주요 메뉴 노출 확인
- 홈에서 Signup/Login 페이지 이동 확인
- 로그인 실패 후 로그인 페이지 유지 및 오류 확인
- 로그인 페이지 직접 URL 접속 확인

---

## 프로젝트 구조

```
web-portal-demo-playwright/
├── .github/workflows/
│   └── playwright.yml     # CI 설정
├── pages/
│   ├── BasePage.ts        # 공통 navigate/title 메서드
│   ├── HomePage.ts        # 홈 페이지 요소 및 동작
│   ├── LoginPage.ts       # 로그인/회원가입 폼 요소 및 동작
│   └── SignupPage.ts      # 회원가입 상세 폼 요소
├── tests/
│   ├── login.spec.ts      # 로그인 시나리오
│   ├── signup.spec.ts     # 회원가입 시나리오
│   └── account.spec.ts    # 계정 접근 및 내비게이션 시나리오
├── playwright.config.ts
└── package.json
```

---

## 로컬 실행 방법

```bash
# 1. 클론
git clone <repository-url>
cd web-portal-demo-playwright

# 2. 의존성 설치
npm install

# 3. Playwright 브라우저 설치
npx playwright install chromium

# 4. 테스트 실행
npm test

# 5. 리포트 확인
npm run report
```

---

## GitHub Actions CI

- Push 시 자동으로 테스트 실행
- `npx playwright install --with-deps chromium` 으로 CI 환경에서도 브라우저 설치 완료
- 테스트 결과는 Artifacts에서 HTML 리포트로 확인 가능

---

## 향후 개선 방향

- 인증이 필요한 계정정보/보안 영역 시나리오 추가 (GitHub Secrets 활용)
- Maestro를 활용한 모바일 E2E 자동화로 확장
- 데이터 드리븐 테스트 (CSV 기반 파라미터화)
