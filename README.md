# 조영남 교수 온라인 명함

표지에서 명함을 누르면 연락처 상세 화면이 열립니다. 연락처 저장, 전화, 이메일, 명함 공유, QR 이미지 저장을 지원합니다.

## 파일

- index.html — 공유용 명함 표지
- card.html — 연락처 상세 화면
- card-data.js — 이름, 소속, 연락처 및 학과 링크
- style.css, script.js, qr.js — 디자인과 동작
- contact.vcf — UTF-8 연락처 파일
- assets/ — 프로필 일러스트, 공유 이미지, QR코드와 아이콘

## 수정과 배포

card-data.js와 contact.vcf를 함께 수정하세요. 표지의 이름과 소속은 index.html에서도 수정합니다. 공유 미리보기는 index.html과 card.html의 Open Graph 정보 및 assets/share.png를 수정하세요.

GitHub 저장소의 main 브랜치 루트에서 Settings → Pages → Deploy from a branch → main / (root)로 게시합니다. 공개 주소가 바뀌면 두 HTML의 og:url과 og:image를 갱신하세요. QR은 접속 주소를 기준으로 브라우저에서 생성합니다.

연구실 번호는 유선전화이므로 문자 연결을 표시하지 않습니다. 휴대전화 번호가 확인되면 문자 버튼을 추가할 수 있습니다. 페이지는 방문 정보를 수집하지 않습니다.

원본 CSS 또는 JavaScript를 수정한 뒤 명함 폴더에서 node sync-assets.cjs를 실행해 게시용 파일을 갱신하세요.
