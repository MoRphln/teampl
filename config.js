// 팀플자리 Supabase 연결 정보 (공개돼도 되는 값만 있음)
// url/key: 센서·자리·QR 체크인이 쓰는 프로젝트 (보드가 데이터를 보내는 곳)
// team: 팀·친구·초대·나가기·회의록 AI가 쓰는 프로젝트 (team_all.sql을 실행한 곳)
//       team 쪽이 응답하지 않으면 앱이 알아서 url/key 프로젝트로 돌아감
// device_key(보드용 비밀 키)는 절대 여기에 넣지 말 것 — 이 파일은 누구나 볼 수 있음
window.TEAMPL_SUPABASE = {
  url: 'https://wyekazlqaisuoapiitdz.supabase.co',
  key: 'sb_publishable_ex91hhbYH3gpU4yyy4SreQ_N1vk9F6m',
  team: {
    url: 'https://bvkpijllrxxfdfdqgcxm.supabase.co',
    key: 'sb_publishable_8T8n072o4fF2OppMVCD_pg_u54zb2x8'
  }
};
