# MarginKit 진행 현황 & 인수인계 노트 (`HANDOFF.md`)

보조 채팅(`/btw`)까지 반영 완료된 최신 운영·수익화 현황 요약입니다. 메인 대화에서는 이 파일만 참고해 바로 다음 작업(추가 제휴 연결 또는 국내 2호기 `kr-pocket-bot` 구축)을 이어가면 됩니다.

---

## 1. 플랫폼 & 자동화 파이프라인 상태 (정상 가동 중)
* **라이브 URL:** `https://chichochoi.github.io/marginkit/`
* **무토큰 소셜·RSS 부스터:**
  * RSS 피드: `https://chichochoi.github.io/marginkit/rss.xml` (MRSS 이미지 및 요약 포함)
  * 비공개 1클릭 홍보 키트: `https://chichochoi.github.io/marginkit/promo-kit/` (`noindex, nofollow`)
* **CI 워크플로우 수정 완료 (`.github/workflows/deploy-and-drip.yml`):**
  * 일일 자동 발행(`drip`) 시 `data/social-pack.json` 스테이징 누락으로 `git pull --rebase`가 중단되던 문제를 `git add -A`로 수정 완료. 이후 클라우드 일일 자동 발행 및 로컬 저수지 보충(`MarginKit Reservoir Auto-Generator`) 모두 정상 작동 확인됨.

---

## 2. 카테고리 및 슬러그별 수익화(Affiliate) 현황 (`data/affiliates.json`)
* **`creator` (개통 완료):** **beehiiv** (`https://www.beehiiv.com/?via=u3rfubfuge`, `isAffiliate: true`)
* **`ecommerce` 기본 (개통 완료):** **EverBee** (`https://www.everbee.io/?via=c7bcd6`, `isAffiliate: true`)
* **`bySlug["amazon-*"]` 핀셋 배너 (개통 완료):** **Helium 10** (`https://i.helium10.com/9Vkm9Q`, `isAffiliate: true` — Impact 외부 직링 신청 승인 완료)
* **미개통/대기 슬롯 (`payments`, `tax`, `freelance`, `bySlug["printify-*"]`):**
  * **Impact.com:** 전자 세금서류(`W-8BEN`) 제출 완료 (개인 보관본 PDF는 Git 외부 로컬 `Documents/Affiliate_Tax_Docs/` 폴더에 별도 보관. 만약 내부 검토 중 상세 도로명 영문 주소 보완 요청 메일이 오면 그때만 도로명 주소를 넣어 재제출).
  * **PartnerStack:** 신생 `github.io` 트래픽 사유로 *내부 마켓플레이스 검색 탭*만 제한되었으며, 이미 신청해 둔 개별 건(`Printify`, `FreshBooks`, `Deel`, `Salesforce`) 심사는 영향 없이 유지 중. 추후 신규 브랜드 추가 시 브랜드 공식 홈페이지의 외부 전용 가입 링크(Direct Invite) 또는 자체 제휴 프로그램(`Hello Bonsai` 등) 활용 가능.

---

## 3. 다음 진행 예정 작업
1. 심사 대기 중인 제휴(`Printify` → `bySlug["printify-*"]`, `FreshBooks` → `tax` 등) 승인 메일 수신 시 `data/affiliates.json` 반영 후 `npm run sync` 실행.
2. 별도 워크스페이스(`C:\Users\user\.gemini\antigravity\scratch\kr-pocket-bot`)에 국내 빠른 현금흐름용 2호기(무료 공공·생활혜택 RSS 수집 + 스레드 본문/대댓글 2단 분리 공식 API & 텔레그램 발행 봇) 구축 진행.
