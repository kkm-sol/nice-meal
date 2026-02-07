# NEIS 우리학교 급식 찾기 📚

구글 AI 스튜디오에서 제작한 NEIS 급식 조회 웹앱입니다. Netlify를 통해 웹앱으로 배포됩니다.

> **View your app in AI Studio:** https://ai.studio/apps/drive/19V1TqB05-NP3m-0qE-g31se9B_ihNH79

## 📋 목차
- [로컬 개발](#로컬-개발)
- [Netlify 배포](#netlify-배포)
- [환경 변수 설정](#환경-변수-설정)

---

## 로컬 개발

### 필수 사항
- Node.js 18 이상
- npm 또는 yarn

### 설정 및 실행

1. **의존성 설치:**
   ```bash
   npm install
   ```

2. **환경 변수 설정** - `.env.local` 파일 수정:
   ```bash
   GEMINI_API_KEY=your_gemini_api_key_here
   VITE_NEIS_API_KEY=your_neis_api_key_here
   ```

3. **개발 서버 실행:**
   ```bash
   npm run dev
   ```

4. **브라우저에서 접속:**
   ```
   http://localhost:3000
   ```

---

## Netlify 배포 🚀

### 📌 배포 단계별 가이드

#### 1단계: GitHub에 코드 업로드

**① Git 초기화 (처음인 경우):**
```bash
git init
git remote add origin https://github.com/your-username/your-repo.git
git branch -M main
```

**② 커밋 및 푸시:**
```bash
git add .
git commit -m "Initial commit: NEIS 급식 조회 웹앱"
git push -u origin main
```

#### 2단계: Netlify 계정 설정

1. [Netlify](https://netlify.com)에 접속
2. "Sign up" 또는 GitHub 계정으로 로그인
3. 이메일 인증 완료

#### 3단계: 저장소 연결

1. Netlify 대시보시 → "Add new site" 클릭
2. "Import an existing project" 클릭
3. "Connect to Git" 선택
4. GitHub 인증 (권한 허용)
5. 저장소 선택: `your-username/neis-school-meal-finder`

#### 4단계: 배포 설정

**Build Settings** (자동 감지되지만 확인):
- **Build command:** `npm run build`
- **Publish directory:** `dist`

#### 5단계: 환경 변수 설정 ✅ **중요**

**Netlify 대시보드 경로:**
- 사이트 선택 → **"Site settings"** → **"Build & deploy"** → **"Environment"**

**환경 변수 추가:**
```
VITE_NEIS_API_KEY = your_neis_api_key
GEMINI_API_KEY = your_gemini_api_key  (선택사항)
```

> **⚠️ 중요**: 환경 변수를 설정하지 않으면 배포 후 앱이 작동하지 않습니다.

#### 6단계: 배포 완료

1. 모든 설정 확인
2. **"Deploy"** 버튼 클릭
3. 배포 로그 확인 (완료까지 약 1-2분 소요)
4. **"Site overview"** → URL 클릭하여 확인

### 자동 배포 설정

배포 후 코드 수정 시 자동 배포 활성화:

1. **GitHub 저장소 연결됨** → 코드 변경 시 자동 감지
2. **Push하면 자동 배포** 시작
3. Netlify 대시보드의 **"Deploys"** 탭에서 상태 확인

---

## 환경 변수 설정

### 🔧 로컬 개발 환경

`.env.local` 파일:
```bash
# Google Gemini API 키 (Google AI Studio에서 받음)
GEMINI_API_KEY=your_gemini_api_key

# NEIS API 키 (교육청 공개 API에서 받음)
VITE_NEIS_API_KEY=your_neis_api_key
```

### 🔒 Netlify 프로덕션 환경

1. Netlify 대시보드 → 사이트 선택
2. **Settings** → **Build & deploy** → **Environment**
3. **Edit variables** 클릭
4. 다음 환경 변수 추가:
   | Key | Value |
   |-----|-------|
   | `VITE_NEIS_API_KEY` | NEIS API 키 |
   | `GEMINI_API_KEY` | Gemini API 키 |

5. **Save** 클릭 후 재배포

> **🔐 보안**: API 키는 `.gitignore`에 의해 Git 저장소에 저장되지 않습니다.

### API 키 받는 방법

**NEIS API (필수):**
- [교육청 공개 포털](https://open.neis.go.kr)에서 신청
- 승인까지 1-2일 소요

**Gemini API (선택사항):**
- [Google AI Studio](https://ai.google.dev)에서 발급
- 기본 요청량 무료

---

## 빌드 및 테스트

### 프로덕션 빌드

```bash
npm run build
```

결과: `dist/` 디렉토리

### 빌드 결과 미리보기

```bash
npm run preview
```

---

## 기술 스택 🛠️

| 항목 | 기술 |
|------|------|
| **프레임워크** | React 19 |
| **언어** | TypeScript |
| **빌드 도구** | Vite |
| **스타일링** | Tailwind CSS |
| **배포** | Netlify |
| **API** | NEIS (교육청), Google Gemini |

---

## 문제 해결 🔧

### 배포 후 API 키 오류
- Netlify 환경 변수 설정 확인
- "Deploy" → 최신 배포 로그 확인

### 로컬에서 작동하지만 배포 후 안됨
- `.env.local` 파일이 배포되지 않음 (의도: 보안)
- Netlify에 환경 변수 추가하면 해결

### CORS 오류
- NEIS API는 CORS 허용
- 네트워크 상태 확인

---

## 배포 완료 후

1. ✅ 사이트 URL 테스트
2. ✅ 모든 기능 작동 확인
3. ✅ 학교 검색 → 급식 조회 테스트
4. ✅ 모바일 반응형 확인

---

## 참고 사항

- 소스 코드: [GitHub](https://github.com/your-username/neis-school-meal-finder)
- 배포 사이트: Netlify 제공 URL (커스텀 도메인 연결 가능)
- 자동 HTTPS 제공됨

---

**Happy Coding! 🎉**
