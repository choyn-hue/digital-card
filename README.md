# 디지털 명함

서버 없이 동작하는 한국어 명함입니다. 연락처 저장, 전화·문자·메일 연결, URL 공유 및 QR 이미지 저장을 지원합니다. 개인 정보를 수집하거나 추적하지 않습니다.

## 파일

- index.html — 페이지와 공유 미리보기 메타데이터
- style.css — 반응형 화면과 시스템 다크 모드
- card-data.js — 공개할 명함 정보
- script.js — 화면 표시와 공유 기능
- qr.js — 외부 서비스 없이 QR 생성
- contact.vcf — 연락처 파일
- assets/ — 프로필 및 공유 이미지

## 정보 수정

card-data.js의 값과 contact.vcf를 함께 수정하세요. 이름과 전화번호, 이메일 등은 공개 전에 확인하세요. 링크는 links 배열에 { label: "블로그", url: "https://..." } 형태로 추가합니다. 사진은 assets/에 저장하고 portrait에 상대 경로를 입력합니다.

contact.vcf는 UTF-8로 저장합니다. vCard 3.0 형식의 FN, N, ORG, TITLE, TEL, EMAIL, URL 필드를 사용합니다.

## 로컬 확인

이 폴더에서 정적 웹 서버로 index.html을 열어 확인하세요. 로컬 파일로 직접 열면 공유 및 클립보드 기능은 브라우저 정책에 따라 제한될 수 있습니다.

## GitHub Pages 배포

저장소의 루트에 이 폴더의 **내용물**을 올립니다. Settings → Pages에서 배포 원본을 Deploy from a branch로 설정하고 main 브랜치의 / (root)를 선택합니다. 배포 후 표시되는 HTTPS 주소로 접속하세요.

공유 미리보기는 index.html의 og:url 및 og:image에 실제 배포 주소의 절대 URL을 넣어야 합니다. 카카오톡 등은 자체 캐시를 사용하므로 변경 후 반영이 늦을 수 있습니다. QR코드는 실제 접속 주소를 기준으로 브라우저에서 생성됩니다.
