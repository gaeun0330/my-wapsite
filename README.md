# 김가은 포트폴리오

HTML, CSS, JavaScript로 만든 정적 포트폴리오 사이트입니다. 별도의 패키지 설치나 빌드 과정 없이 GitHub Pages에 배포할 수 있습니다.

## 파일 구성

```text
.
├── .github/workflows/deploy.yml
├── .nojekyll
├── README.md
├── assets/
│   └── public-service.svg
├── index.html
├── script.js
└── style.css
```

## GitHub Pages 배포

1. GitHub에 새 저장소를 만들고 이 폴더의 파일을 `main` 브랜치에 올립니다.
2. 저장소의 **Settings → Pages**에서 배포 소스를 **GitHub Actions**로 선택합니다.
3. `main` 브랜치에 push하면 배포 workflow가 자동으로 실행됩니다. 저장소의 **Actions** 탭에서 진행 상황과 완료된 사이트 주소를 확인할 수 있습니다.

일반적인 주소 형식은 `https://<GitHub 사용자명>.github.io/<저장소명>/`입니다. 저장소 이름이 `<GitHub 사용자명>.github.io`인 경우에는 `https://<GitHub 사용자명>.github.io/`로 열립니다.

## 로컬 미리보기

프로젝트 폴더에서 다음 명령을 실행한 뒤 `http://localhost:8000`을 엽니다.

```sh
python3 -m http.server 8000
```
