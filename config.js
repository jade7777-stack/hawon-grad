// =====================================================
//  하원초 졸업 메시지 라이브 · 설정 파일
//  이 파일만 고치면 됩니다. (따옴표 안의 글자만 바꾸세요)
// =====================================================
window.GRAD_CONFIG = {
  // 화면 위쪽에 나오는 글자
  school: '하원초등학교',
  title: '졸업을 축하해!',
  subtitle: '제42회 졸업식 · 2026. 12. 31.',

  // 구글 Apps Script 웹 앱 주소 (README의 2단계에서 복사한 주소)
  // 비워 두면 예시 메시지가 흐르는 '미리보기 모드'로 열립니다.
  scriptUrl: 'https://script.google.com/macros/s/AKfycbz1hmJhoxYrNIiWg6Sccwe7e6Te2Y9ZZ5pMcHy5jRJlTiJ2uTme-xj0v-pN5eknsOzD/exec',

  // 학부모가 QR로 들어갈 주소. 비워 두면 같은 폴더의 send.html을 자동으로 씁니다.
  sendUrl: '',

  // 배경 사진 (선택). photos 폴더에 사진을 넣고 이름을 적으면 흐리게 바뀌며 지나갑니다.
  // 예: photos: ['photos/01.jpg', 'photos/02.jpg'],
  // 비워 두면 겨울 밤하늘 + 눈 내리는 배경이 나옵니다.
  photos: ['photos/school.jpg'],

  // 배경 음악(BGM). 비워 두면 페이지가 직접 만든 잔잔한 음악이 나옵니다.
  // 곡 파일을 쓰려면 music 폴더에 넣고: bgm: 'music/곡이름.mp3',  (저작권 걱정 없는 곡만 쓰세요)
  bgm: '',
  bgmVolume: 0.22,   // 0 ~ 1 (은은하게)
  bgmAutoStart: true, // 곡 파일(bgm)을 넣으면, 화면을 처음 누르거나 키를 누르는 순간 자동으로 시작

  // 이 시간이 지나면 메시지 보내기가 닫힙니다.
  closeAt: '2027-01-31T00:00:00+09:00',

  // 메시지와 함께 고를 수 있는 아이콘 (5개)
  icons: ['❤️', '👏', '🎓', '🌟', '💐'],
  iconNames: ['하트', '박수', '학사모', '별', '꽃다발']
};
