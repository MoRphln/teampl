# 팀플자리 v2 (실제 데이터 연결판)

## 1. Supabase SQL (SQL Editor에 붙여넣고 Run)
- `teampl-backend/11_team.sql` → `12_friends_leave.sql` → `13_member_tools.sql` 순서
- 이미 실행한 파일은 건너뛰고 다음 것만 실행 (13: 팀원 추방·팀원 바로 친구 추가)

## 2. 사이트 올리기
GitHub `teampl` 저장소 → Add file → Upload files → 이 폴더 안의 파일·폴더 전부(vendor 폴더 포함) 끌어다 놓기 → Commit
- config.js에는 공개용 URL·publishable 키만 있음. device_key는 절대 넣지 말 것

## 3. AI 회의록 (선택 — 안 하면 규칙으로 간단히 정리됨)
1. aistudio.google.com/apikey → Create API key → 키 복사
2. Supabase → Edge Functions → Secrets → 이름 `GEMINI_API_KEY`, 값 = 복사한 키
3. Edge Functions → Deploy a new function → Via Editor → 이름 `minutes-ai` → `teampl-backend/minutes-ai/index.ts` 내용 붙여넣기 → Deploy
4. 만든 함수 설정에서 Verify JWT 끄기
