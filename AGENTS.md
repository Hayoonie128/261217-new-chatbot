# 프로젝트 작업 규칙

코드 작업 전에 이 문서와 기존 파일 및 설정을 먼저 확인하고 필요한 부분만 수정한다.

- Vite와 Vanilla JavaScript를 사용한다.
- HTML, CSS, JavaScript는 각각 별도 파일로 작성한다.
- 프로젝트 루트에 index.html과 vite.config.js 등 설정 파일을 둔다. 애플리케이션 CSS와 JavaScript는 src 폴더에 둔다.
- index.html에서 JavaScript 진입 파일을 type="module"로 연결한다. CSS는 JavaScript 진입 파일에서 import하여 Vite 빌드에 포함한다.
- 외부 JavaScript 라이브러리는 npm install로 설치한 후 import한다. CDN은 사용하지 않는다.
- 작업 후 npm run build로 빌드를 확인한다.

## Netlify 배포

GitHub 저장소를 Netlify에 연결하고 Build command는 `npm run build`, Publish directory는 `dist`로 설정한다.
