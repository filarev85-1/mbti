export interface QuestionOption {
  text: string;
  type: "E" | "I" | "S" | "N" | "T" | "F" | "J" | "P" | "NEUTRAL";
}

export interface Question {
  id: number;
  dimension: "EI" | "SN" | "TF" | "JP";
  question: string;
  options: QuestionOption[];
}

export const introSubtitles: string[] = [
  "오늘부터 금주라던 나원주 형이\n새벽 1시에 외계어($==&×73) 치기 전 만든 테스트",
  "엠밸리 카지노부터 태안 해루질까지,\n요놈스 10년 흑역사 기반 성향 분석기",
  "결혼식 다음 날 출근하고 영월·창원·양양\n실시간 출장 뛰는 징가의 멘탈을 테스트합니다.",
  "투표 안 하면 홍석찬 회장한테 혼남!\n지금 바로 당신의 요놈스 자아를 확인하세요.",
];

export const questionBank: Question[] = [
  // ================= [1] E / I (외향 / 내향) 75문항 =================
  {
    id: 1,
    dimension: "EI",
    question: "금요일 밤, 집에서 쉬려는데 '엠밸리 카지노 개장!' 호출이 왔다.",
    options: [
      { text: "당장 택시 타고 출동! 오늘 밤새 달린다.", type: "E" },
      { text: "일단 단톡방 분위기 보다가 다들 모이면 슬쩍 나간다.", type: "NEUTRAL" },
      { text: "오늘은 패스! 집에서 혼술하며 푹 쉰다.", type: "I" },
    ],
  },
  {
    id: 2,
    dimension: "EI",
    question: "캠핑장 옆 사이트 사람이 아이들을 데리고 와서 먼저 인사를 건넨다.",
    options: [
      { text: "바로 맥주 한 캔 건네며 5분 만에 말 트고 같이 논다.", type: "E" },
      { text: "가볍게 웃으며 인사만 받아주고 우리 텐트로 돌아온다.", type: "NEUTRAL" },
      { text: "어색해서 목례만 짧게 하고 조용히 시선을 피한다.", type: "I" },
    ],
  },
  {
    id: 3,
    dimension: "EI",
    question: "단톡방에 하루 동안 안 읽은 카톡이 300개 쌓여 있다.",
    options: [
      { text: "위로 올려서 다 읽고 중간중간 드립과 리액션을 폭격한다.", type: "E" },
      { text: "중요 공지나 내 이름 언급된 것만 검색해서 대충 파악한다.", type: "NEUTRAL" },
      { text: "읽기 버거워서 알림 끄고 '읽음' 처리만 누른다.", type: "I" },
    ],
  },
  {
    id: 4,
    dimension: "EI",
    question: "연말 모임 1차가 끝나고 다들 2차 노래방에 가자고 외친다.",
    options: [
      { text: "무조건 콜! 마이크 1번 타자는 내 차지다.", type: "E" },
      { text: "가긴 가는데 구석 자리에서 박수만 치며 분위기를 맞춘다.", type: "NEUTRAL" },
      { text: "이미 기가 다 빨려서 '먼저 갈게!' 하고 조용히 귀가한다.", type: "I" },
    ],
  },
  {
    id: 5,
    dimension: "EI",
    question: "주말에 아무 약속도 없이 하루 종일 비어 있을 때 당신은?",
    options: [
      { text: "단톡방에 '오늘 심심한 사람? 번개 고?'를 바로 던진다.", type: "E" },
      { text: "낮엔 집에서 뒹굴거리다 저녁쯤 되면 누굴 볼지 고민한다.", type: "NEUTRAL" },
      { text: "이게 바로 천국이지! 이불 속에서 넷플릭스 정주행한다.", type: "I" },
    ],
  },
  {
    id: 6,
    dimension: "EI",
    question: "태안 갯벌 해루질을 마치고 숙소에 모였을 때 당신의 텐션은?",
    options: [
      { text: "조개 깐 이야기하며 텐션 폭발, 쉴 새 없이 떠든다.", type: "E" },
      { text: "적당히 웃으며 듣다가 맛있는 안주 나오면 열심히 먹는다.", type: "NEUTRAL" },
      { text: "몸이 방전돼서 구석에서 말없이 소주만 홀짝인다.", type: "I" },
    ],
  },
  {
    id: 7,
    dimension: "EI",
    question: "모임에서 처음 보는 지인의 지인이 합석하게 되었다.",
    options: [
      { text: "먼저 이름과 직업을 물으며 자연스럽게 대화를 이끈다.", type: "E" },
      { text: "말 걸어주면 친절하게 대답하지만 먼저 질문하진 않는다.", type: "NEUTRAL" },
      { text: "친한 멤버 옆에 바짝 붙어서 눈만 데굴데굴 굴린다.", type: "I" },
    ],
  },
  {
    id: 8,
    dimension: "EI",
    question: "스트레스를 확 날려버리고 싶은 날, 당신이 고르는 방법은?",
    options: [
      { text: "시끌벅적한 술자리에서 친구들과 수다 떨며 푼다.", type: "E" },
      { text: "절친 딱 한 명만 만나서 조용히 밥 먹고 커피 마신다.", type: "NEUTRAL" },
      { text: "아무도 없는 방에서 혼자 음악 듣거나 잠을 잔다.", type: "I" },
    ],
  },
  {
    id: 9,
    dimension: "EI",
    question: "여행 중 단체 사진을 찍을 때 당신의 위치와 포즈는?",
    options: [
      { text: "정중앙 맨 앞! 브이와 함께 세상에서 제일 해맑게 찍힌다.", type: "E" },
      { text: "적당히 중간쯤 서서 무난하게 미소 짓고 끝낸다.", type: "NEUTRAL" },
      { text: "슬쩍 맨 뒤나 구석으로 빠져서 얼굴 반만 나오게 찍는다.", type: "I" },
    ],
  },
  {
    id: 10,
    dimension: "EI",
    question: "모임 회식 중 갑자기 분위기가 3초간 조용해졌다.",
    options: [
      { text: "정적을 못 참고 바로 아무 말이나 던지며 분위기를 살린다.", type: "E" },
      { text: "술잔을 들며 누가 먼저 말 꺼내길 살짝 기다린다.", type: "NEUTRAL" },
      { text: "오히려 편하다며 조용히 고기만 뒤집고 쌈을 싼다.", type: "I" },
    ],
  },
  {
    id: 11,
    dimension: "EI",
    question: "오랜만에 모임 공지가 떴는데 '전원 참석 필수!'라고 적혀 있다.",
    options: [
      { text: "와 다 모이네! 벌써 설레서 달력에 동그라미 친다.", type: "E" },
      { text: "스케줄 되면 가겠지만 무리해서까지 맞추진 않는다.", type: "NEUTRAL" },
      { text: "사람 너무 많으면 피곤한데... 갈지 말지 내적 갈등한다.", type: "I" },
    ],
  },
  {
    id: 12,
    dimension: "EI",
    question: "술자리에서 재미있는 썰(에피소드)이 생각났을 때 당신은?",
    options: [
      { text: "'얘들아 내 얘기 좀 들어봐!' 하며 오디오를 꽉 채운다.", type: "E" },
      { text: "대화 주제가 맞을 때만 옆 사람에게 슬쩍 얘기해 준다.", type: "NEUTRAL" },
      { text: "말하기 귀찮아서 속으로만 피식 웃고 넘어간다.", type: "I" },
    ],
  },
  {
    id: 13,
    dimension: "EI",
    question: "캠핑장에서 아침 7시에 일찍 깼는데 다른 사람들은 다 자고 있다.",
    options: [
      { text: "심심하니까 커피 타 놓고 먼저 깬 사람 찾아 어슬렁거린다.", type: "E" },
      { text: "조용히 혼자 커피 한 잔 내리며 스마트폰을 본다.", type: "NEUTRAL" },
      { text: "아무도 안 깬 이 고요한 시간이 너무 좋아서 더 누워 있는다.", type: "I" },
    ],
  },
  {
    id: 14,
    dimension: "EI",
    question: "단톡방에 멤버가 웃긴 사진이나 짤을 하나 올렸다.",
    options: [
      { text: "바로 'ㅋㅋㅋㅋㅋ'와 함께 더 웃긴 짤로 맞받아친다.", type: "E" },
      { text: "공감(이모티콘) 버튼만 꾹 누르고 조용히 창을 닫는다.", type: "NEUTRAL" },
      { text: "혼자 속으로 웃고 굳이 답장은 안 한다.", type: "I" },
    ],
  },
  {
    id: 15,
    dimension: "EI",
    question: "1박 2일 여행을 다녀온 직후, 월요일의 당신 컨디션은?",
    options: [
      { text: "에너지 충전 완료! 사진 보며 벌써 다음 여행을 추진한다.", type: "E" },
      { text: "재밌었지만 하루쯤은 일찍 자며 피로를 풀어야 한다.", type: "NEUTRAL" },
      { text: "기력이 바닥나서 일주일간 아무도 안 만나고 동굴에 들어간다.", type: "I" },
    ],
  },
  {
    id: 16,
    dimension: "EI",
    question: "홍석찬 회장이 '오늘 생일자 건배사 한마디!'라며 당신을 지목했다.",
    options: [
      { text: "벌떡 일어나서 위트 있는 멘트로 좌중을 뒤집어놓는다.", type: "E" },
      { text: "수줍게 '다들 감사합니다, 짠!' 하고 후다닥 앉는다.", type: "NEUTRAL" },
      { text: "얼굴이 시뻘게지며 '아 왜 시켜요~' 하고 손을 내젓는다.", type: "I" },
    ],
  },
  {
    id: 17,
    dimension: "EI",
    question: "마트에서 장을 보러 갔는데 직원이 시식을 권하며 말을 건다.",
    options: [
      { text: "맛있게 먹고 '여기 양념 뭐 들어갔어요?' 하며 수다 떤다.", type: "E" },
      { text: "웃으며 받아먹고 '맛있네요' 한 마디 남기고 지나간다.", type: "NEUTRAL" },
      { text: "부담스러워서 눈 안 마주치고 다른 코너로 휙 돈다.", type: "I" },
    ],
  },
  {
    id: 18,
    dimension: "EI",
    question: "고민이 생겼을 때 당신이 먼저 하는 행동은?",
    options: [
      { text: "친한 멤버에게 바로 전화해서 털어놓으며 정리한다.", type: "E" },
      { text: "혼자 며칠 생각해 보다가 도저히 안 풀리면 물어본다.", type: "NEUTRAL" },
      { text: "누구에게도 말하지 않고 혼자 머릿속으로 삭히고 해결한다.", type: "I" },
    ],
  },
  {
    id: 19,
    dimension: "EI",
    question: "전화 vs 카톡, 당신이 더 편하게 느끼는 연락 방식은?",
    options: [
      { text: "타자 치기 답답해! 그냥 전화 한 통으로 1분 만에 끝낸다.", type: "E" },
      { text: "급한 일은 전화, 안 급한 일은 카톡으로 상황에 맞춘다.", type: "NEUTRAL" },
      { text: "전화 벨 울리면 심장 철렁! 웬만하면 카톡으로 주고받는다.", type: "I" },
    ],
  },
  {
    id: 20,
    dimension: "EI",
    question: "나원주 형이 갑자기 '지금 동네 앞인데 치킨 한 마리 할래?'라고 연락했다.",
    options: [
      { text: "슬리퍼 끌고 10분 만에 튀어나간다.", type: "E" },
      { text: "시간이랑 기분 봐서 잠깐만 들렀다 올지 고민한다.", type: "NEUTRAL" },
      { text: "이미 씻고 잠옷 입어서 '담에 먹자~' 하고 거절한다.", type: "I" },
    ],
  },
  {
    id: 21,
    dimension: "EI",
    question: "모임에 조금 늦게 도착해서 문을 열고 들어가는 순간!",
    options: [
      { text: "'오래 기다렸지~!' 크게 인사하며 시선을 한 몸에 받는다.", type: "E" },
      { text: "가볍게 손 한 번 흔들고 빈자리로 자연스럽게 걸어간다.", type: "NEUTRAL" },
      { text: "조용히 문 닫고 가장 가까운 구석 자리에 몰래 앉는다.", type: "I" },
    ],
  },
  {
    id: 22,
    dimension: "EI",
    question: "단체 여행 숙소에 도착했는데 방 배정을 해야 한다.",
    options: [
      { text: "밤새 떠들 수 있는 거실 옆 큰 방으로 자원한다.", type: "E" },
      { text: "남는 방 아무 데나 배정받는 대로 쓴다.", type: "NEUTRAL" },
      { text: "문 닫고 조용히 잘 수 있는 제일 안쪽 구석 방을 찜한다.", type: "I" },
    ],
  },
  {
    id: 23,
    dimension: "EI",
    question: "새로운 사람들을 만나는 자리에 초대받았을 때 당신의 속마음은?",
    options: [
      { text: "'새로운 친구 사귀는 거 재밌지!' 기대하며 나간다.", type: "E" },
      { text: "아는 사람이 한 명이라도 있으면 가고, 없으면 고민된다.", type: "NEUTRAL" },
      { text: "'아 기 빨릴 것 같은데...' 핑계 대고 빠지고 싶다.", type: "I" },
    ],
  },
  {
    id: 24,
    dimension: "EI",
    question: "일상에서 재밌는 일을 겪었을 때 가장 먼저 드는 생각은?",
    options: [
      { text: "'이건 무조건 단톡방에 공유해야 돼!' 사진부터 찍는다.", type: "E" },
      { text: "나중에 모임에서 만나면 그때 썰로 풀어야지 하고 기억해 둔다.", type: "NEUTRAL" },
      { text: "'재밌었네' 하고 나 혼자 간직하며 피식 웃고 끝낸다.", type: "I" },
    ],
  },
  {
    id: 25,
    dimension: "EI",
    question: "술자리에서 분위기가 무르익어 벌칙 게임(진실게임 등)을 하자고 한다.",
    options: [
      { text: "신나서 룰 정하고 앞장서서 멤버들을 몰아간다.", type: "E" },
      { text: "시키는 건 빼지 않고 하지만 굳이 주도하진 않는다.", type: "NEUTRAL" },
      { text: "질문 받을까 봐 조용히 술잔만 만지작거린다.", type: "I" },
    ],
  },
  {
    id: 26,
    dimension: "EI",
    question: "휴게소에서 잠깐 쉬는데 다른 멤버들이 벤치에 모여 수다를 떨고 있다.",
    options: [
      { text: "간식 하나씩 사 들고 바로 합류해서 같이 떠든다.", type: "E" },
      { text: "화장실 다녀오며 잠깐 얼굴 비추고 차로 돌아간다.", type: "NEUTRAL" },
      { text: "조용히 혼자 커피 한 잔 마시며 잠깐 숨을 고른다.", type: "I" },
    ],
  },
  {
    id: 27,
    dimension: "EI",
    question: "미용실이나 택시에서 기사님/디자이너가 계속 말을 걸어온다.",
    options: [
      { text: "신나서 동네 맛집부터 세상 돌아가는 얘기까지 다 한다.", type: "E" },
      { text: "적당히 맞장구쳐 주다가 적당한 타이밍에 조용해진다.", type: "NEUTRAL" },
      { text: "피곤해서 '네~' 단답형으로 대답하며 빨리 끝나길 빈다.", type: "I" },
    ],
  },
  {
    id: 28,
    dimension: "EI",
    question: "단톡방에서 누군가 '다들 뭐 해?'라고 톡을 남겼다.",
    options: [
      { text: "10초 만에 '집이지! 왜?' 하고 바로 대화를 이어간다.", type: "E" },
      { text: "다른 사람이 먼저 답장하는지 보고 천천히 낀다.", type: "NEUTRAL" },
      { text: "특별한 용건 아니면 조용히 읽씹하고 넘긴다.", type: "I" },
    ],
  },
  {
    id: 29,
    dimension: "EI",
    question: "생일날 친구들이 몰래 서프라이즈 파티를 열어준다면?",
    options: [
      { text: "감동 폭발! 인증샷 찍고 밤새 그 텐션을 즐긴다.", type: "E" },
      { text: "고맙긴 한데 주목받는 건 살짝 쑥스러워 웃기만 한다.", type: "NEUTRAL" },
      { text: "감사하지만 시선이 집중되는 게 너무 부담스럽고 민망하다.", type: "I" },
    ],
  },
  {
    id: 30,
    dimension: "EI",
    question: "단체 캠핑에서 저녁 고기를 구울 때 당신이 맡고 싶은 역할은?",
    options: [
      { text: "여기저기 테이블 돌며 짠하고 분위기 띄우는 홍보대사.", type: "E" },
      { text: "옆에서 채소 씻거나 상추 나르며 적당히 거드는 보조.", type: "NEUTRAL" },
      { text: "말없이 집게 잡고 고기만 완벽하게 굽는 장인.", type: "I" },
    ],
  },
  {
    id: 31,
    dimension: "EI",
    question: "주말에 카페에 갔을 때 당신이 선호하는 자리는?",
    options: [
      { text: "탁 트인 중앙 테이블이나 창가, 사람 구경하기 좋은 곳.", type: "E" },
      { text: "아무 데나 콘센트 있고 의자 편한 자리.", type: "NEUTRAL" },
      { text: "벽에 등 기대고 남들 시선이 안 닿는 구석 자리.", type: "I" },
    ],
  },
  {
    id: 32,
    dimension: "EI",
    question: "긴장되거나 지루한 대기 시간이 30분 생겼다.",
    options: [
      { text: "옆 사람과 수다 떨거나 친구한테 전화해서 시간을 보낸다.", type: "E" },
      { text: "단톡방 눈팅하거나 인터넷 기사 좀 읽으며 보낸다.", type: "NEUTRAL" },
      { text: "이어폰 꽂고 혼자 멍때리거나 조용히 휴식한다.", type: "I" },
    ],
  },
  {
    id: 33,
    dimension: "EI",
    question: "모임에서 1년에 두 마디만 하는 신비주의 멤버가 있다고 하면?",
    options: [
      { text: "왜 말이 없냐며 계속 말 걸고 단톡방에 소환한다.", type: "E" },
      { text: "가끔 올 때마다 반갑게 한 마디 건네고 존중한다.", type: "NEUTRAL" },
      { text: "'오히려 멋있다'며 나도 조용히 관망하는 편이다.", type: "I" },
    ],
  },
  {
    id: 34,
    dimension: "EI",
    question: "할로윈 캠핑처럼 다 같이 분장이나 드레스코드를 맞추자고 한다.",
    options: [
      { text: "제일 튀고 웃긴 코스튬을 준비해서 시선을 강탈한다.", type: "E" },
      { text: "머리띠나 소품 하나 정도만 가볍게 착용해서 맞춘다.", type: "NEUTRAL" },
      { text: "부끄러워서 평상복 입고 사진 찍을 때만 뒤로 숨는다.", type: "I" },
    ],
  },
  {
    id: 35,
    dimension: "EI",
    question: "회사나 모임에서 큰 행사를 마치고 뒤풀이를 가자고 한다.",
    options: [
      { text: "뒤풀이가 진짜 메인이지! 무조건 참석해서 푼다.", type: "E" },
      { text: "1차만 잠깐 얼굴 비추고 적당한 시간에 빠진다.", type: "NEUTRAL" },
      { text: "행사만으로도 에너지 고갈! 바로 집으로 직행한다.", type: "I" },
    ],
  },
  {
    id: 36,
    dimension: "EI",
    question: "단톡방에서 나에 대한 농담이나 놀림이 시작됐다.",
    options: [
      { text: "더 센 드립으로 받아치며 단톡방 텐션을 끌어올린다.", type: "E" },
      { text: "가볍게 '아 왜 그래~' 웃으며 자연스럽게 넘긴다.", type: "NEUTRAL" },
      { text: "대꾸하기 피곤해서 그냥 조용히 지나가길 기다린다.", type: "I" },
    ],
  },
  {
    id: 37,
    dimension: "EI",
    question: "아이들 운동회나 동네 체육대회에 갔을 때 당신의 모습은?",
    options: [
      { text: "목이 쉬도록 응원하고 계주까지 자원해서 뛴다.", type: "E" },
      { text: "박수 치며 응원하다가 내 차례 오면 무난히 참여한다.", type: "NEUTRAL" },
      { text: "그늘막 텐트 안에서 얌전히 지켜보며 박수만 친다.", type: "I" },
    ],
  },
  {
    id: 38,
    dimension: "EI",
    question: "친한 멤버들과 1박 2일로 놀러 갔는데 밤 12시가 넘었다.",
    options: [
      { text: "이제 시작이지! 새벽 3시까지 끝장 토크를 달린다.", type: "E" },
      { text: "분위기 좋으면 조금 더 앉아 있다가 졸리면 들어간다.", type: "NEUTRAL" },
      { text: "눈꺼풀이 천근만근, '먼저 잘게~' 하고 이불로 쏙 들어간다.", type: "I" },
    ],
  },
  {
    id: 39,
    dimension: "EI",
    question: "맛집에 웨이팅이 1시간 걸린다. 일행들과 기다리는 동안 당신은?",
    options: [
      { text: "수다 떨다 보면 1시간이 10분 같다! 전혀 안 지루하다.", type: "E" },
      { text: "중간중간 얘기하다가 각자 폰도 보며 적당히 기다린다.", type: "NEUTRAL" },
      { text: "말없이 휴대폰만 보다가 슬슬 기가 빨리고 지친다.", type: "I" },
    ],
  },
  {
    id: 40,
    dimension: "EI",
    question: "SNS(인스타, 카톡 프사 등)를 활용하는 당신의 스타일은?",
    options: [
      { text: "맛있는 거 먹거나 놀러 가면 실시간으로 바로 올린다.", type: "E" },
      { text: "가끔 정말 잘 나온 사진이나 큰 이벤트 때만 올린다.", type: "NEUTRAL" },
      { text: "프사도 몇 년째 그대로, 남들 거 눈팅만 조용히 한다.", type: "I" },
    ],
  },
  {
    id: 41,
    dimension: "EI",
    question: "당신이 생각하는 '완벽한 주말 휴가'의 모습은?",
    options: [
      { text: "사람들과 함께 먹고 마시고 떠드는 시끌벅적한 여행.", type: "E" },
      { text: "하루는 사람 만나고 하루는 집에서 푹 쉬는 반반 주말.", type: "NEUTRAL" },
      { text: "아무 방해 없이 나만의 속도로 쉬는 조용한 집콕/혼여행.", type: "I" },
    ],
  },
  {
    id: 42,
    dimension: "EI",
    question: "단톡방에 '갑자기 궁금한데 다들 저녁 뭐 먹어?'라고 올라왔다.",
    options: [
      { text: "먹던 밥 사진 찍어서 바로 올리며 메뉴 배틀을 시작한다.", type: "E" },
      { text: "글로 간단하게 '김치찌개~' 정도만 치고 나간다.", type: "NEUTRAL" },
      { text: "굳이 올리기 귀찮아서 조용히 밥만 먹는다.", type: "I" },
    ],
  },
  {
    id: 43,
    dimension: "EI",
    question: "다 같이 보드게임이나 내기 당구를 칠 때 당신의 태도는?",
    options: [
      { text: "리액션 과하게 하며 훈수 두고 판을 들썩이게 만든다.", type: "E" },
      { text: "적당히 웃으면서 내 차례에만 집중해서 플레이한다.", type: "NEUTRAL" },
      { text: "조용히 옆에서 구경만 하거나 시키면 마지못해 낀다.", type: "I" },
    ],
  },
  {
    id: 44,
    dimension: "EI",
    question: "오랜만에 만난 멤버가 '요즘 어떻게 지내?'라고 물었다.",
    options: [
      { text: "그동안 있었던 일들을 A부터 Z까지 신나게 풀어놓는다.", type: "E" },
      { text: "'그냥 똑같지 뭐~' 하고 근황 1~2개만 짧게 말한다.", type: "NEUTRAL" },
      { text: "'잘 지내~ 너는?' 하고 재빨리 상대방에게 질문을 넘긴다.", type: "I" },
    ],
  },
  {
    id: 45,
    dimension: "EI",
    question: "불멍(모닥불 보기)을 하면서 멤버들과 둘러앉아 있다.",
    options: [
      { text: "불멍하면서도 속 깊은 얘기와 농담을 쉴 새 없이 나눈다.", type: "E" },
      { text: "가끔 한 마디씩 던지며 적당히 여유를 즐긴다.", type: "NEUTRAL" },
      { text: "아무 말도 안 하고 타닥타닥 불타는 소리만 듣는다.", type: "I" },
    ],
  },
  {
    id: 46,
    dimension: "EI",
    question: "모임 회장이 '다음 달 총무 좀 맡아줄 사람?'이라고 물었다.",
    options: [
      { text: "어차피 할 거 내가 시원하게 나서서 멤버들 챙긴다.", type: "E" },
      { text: "다들 안 하면 어쩔 수 없이 한 번쯤 맡아본다.", type: "NEUTRAL" },
      { text: "연락 돌리고 독촉하는 게 부담스러워 조용히 고개를 숙인다.", type: "I" },
    ],
  },
  {
    id: 47,
    dimension: "EI",
    question: "술자리가 너무 재밌었는데 계산하고 나오니 밤 11시 반이다.",
    options: [
      { text: "'아직 안 끝났어! 편의점 맥주 한 캔 더?' 하며 붙잡는다.", type: "E" },
      { text: "누구 한 명 더 가자고 하면 따라가고, 아니면 집에 간다.", type: "NEUTRAL" },
      { text: "'딱 좋네~' 만족하며 제일 먼저 택시 타고 귀가한다.", type: "I" },
    ],
  },
  {
    id: 48,
    dimension: "EI",
    question: "주변에서 당신을 평가할 때 자주 듣는 말은?",
    options: [
      { text: "'너 있으면 분위기 확 살아!', '말 진짜 재밌게 한다'", type: "E" },
      { text: "'적당히 잘 어울리고 무난해', '알면 알수록 괜찮아'", type: "NEUTRAL" },
      { text: "'생각보다 조용하네', '속마음을 잘 모르겠어'", type: "I" },
    ],
  },
  {
    id: 49,
    dimension: "EI",
    question: "새로운 취미(러닝, 골프, 낚시 등)를 시작하려고 한다.",
    options: [
      { text: "동호회나 모임부터 가입해서 사람들과 함께 배운다.", type: "E" },
      { text: "친한 친구 한 명 꼬셔서 둘이 가볍게 시작해 본다.", type: "NEUTRAL" },
      { text: "유튜브 보고 혼자 조용히 연습하며 실력을 키운다.", type: "I" },
    ],
  },
  {
    id: 50,
    dimension: "EI",
    question: "단톡방에 '오늘 점심 뷔페 가는데 같이 갈 사람?' 공지가 떴다.",
    options: [
      { text: "메뉴도 안 보고 '저요! 10분 뒤 출발!' 외친다.", type: "E" },
      { text: "누구누구 가는지 명단 먼저 보고 결정한다.", type: "NEUTRAL" },
      { text: "오늘은 혼자 편하게 먹고 싶어서 조용히 패스한다.", type: "I" },
    ],
  },
  {
    id: 51,
    dimension: "EI",
    question: "모임에서 처음 가본 식당인데 음식이 정말 맛있다.",
    options: [
      { text: "사장님께 말 걸어서 극찬하고 다음 모임 장소로 바로 추천한다.", type: "E" },
      { text: "일행들에게 '여기 진짜 괜찮네' 하며 맛있게 먹는다.", type: "NEUTRAL" },
      { text: "조용히 끝까지 다 먹고 속으로만 '나중에 혼자 또 와야지' 한다.", type: "I" },
    ],
  },
  {
    id: 52,
    dimension: "EI",
    question: "하루 종일 말 한마디도 안 하고 집에 혼자 있었다면?",
    options: [
      { text: "입에 거미줄 칠 것 같아서 아무에게나 전화를 건다.", type: "E" },
      { text: "하루 정도는 괜찮은데 이틀째 되면 살짝 심심해진다.", type: "NEUTRAL" },
      { text: "전혀 문제없다! 오히려 에너지가 100% 충전된다.", type: "I" },
    ],
  },
  {
    id: 53,
    dimension: "EI",
    question: "노래방에서 다른 멤버가 노래를 부를 때 당신은?",
    options: [
      { text: "탬버린 흔들고 일어나서 코러스 넣고 떼창을 유도한다.", type: "E" },
      { text: "앉아서 박수 치며 따라 부르다가 간식 좀 집어 먹는다.", type: "NEUTRAL" },
      { text: "조용히 리모컨으로 내 노래나 다음 순서만 찾는다.", type: "I" },
    ],
  },
  {
    id: 54,
    dimension: "EI",
    question: "여행지에서 길을 잃었을 때 당신의 첫 번째 행동은?",
    options: [
      { text: "지나가는 현지인에게 바로 다가가서 길을 물어본다.", type: "E" },
      { text: "지도 앱 먼저 찾아보고 그래도 모르면 물어본다.", type: "NEUTRAL" },
      { text: "사람한테 묻기 싫어서 지도 앱만 뚫어지게 보며 스스로 찾는다.", type: "I" },
    ],
  },
  {
    id: 55,
    dimension: "EI",
    question: "단톡방에서 두 멤버가 티격태격 장난을 치고 있다.",
    options: [
      { text: "바로 중간에 끼어들어서 불을 지피며 웃음을 키운다.", type: "E" },
      { text: "가볍게 '그만들 해~ ㅋㅋ' 한 줄 치고 구경한다.", type: "NEUTRAL" },
      { text: "조용히 눈팅만 하며 팝콘 뜯고 지나간다.", type: "I" },
    ],
  },
  {
    id: 56,
    dimension: "EI",
    question: "아이들 생일파티나 가족 모임이 끝난 후 당신의 상태는?",
    options: [
      { text: "다들 즐거워해서 뿌듯! 어른들끼리 2차 가고 싶다.", type: "E" },
      { text: "피곤하긴 하지만 기분 좋게 정리하고 쉰다.", type: "NEUTRAL" },
      { text: "진 다 빠져서 소파에 드러누워 한 시간 동안 말이 없다.", type: "I" },
    ],
  },
  {
    id: 57,
    dimension: "EI",
    question: "어색한 엘리베이터 안에서 이웃 주민과 단둘이 탔다.",
    options: [
      { text: "'오늘 날씨 좋네요~' 먼저 가볍게 말을 건다.", type: "E" },
      { text: "눈 마주치면 살짝 목례만 하고 층수 버튼을 본다.", type: "NEUTRAL" },
      { text: "휴대폰 화면만 뚫어지게 보며 빨리 도착하길 빈다.", type: "I" },
    ],
  },
  {
    id: 58,
    dimension: "EI",
    question: "단체 여행에서 자유 시간이 2시간 주어졌다.",
    options: [
      { text: "'다 같이 카페 갈 사람?' 멤버들을 모아 함께 움직인다.", type: "E" },
      { text: "마음 맞는 한두 명이랑 가볍게 산책하고 온다.", type: "NEUTRAL" },
      { text: "혼자 조용히 이어폰 끼고 골목을 거닐며 쉰다.", type: "I" },
    ],
  },
  {
    id: 59,
    dimension: "EI",
    question: "평소 알고 지내던 지인이 우연히 길에서 나를 불렀다.",
    options: [
      { text: "반갑게 달려가서 10분 넘게 근황 토크를 나눈다.", type: "E" },
      { text: "짧게 인사하고 '나중에 밥 한번 먹자~' 하고 헤어진다.", type: "NEUTRAL" },
      { text: "미리 발견했으면 모른 척 반대편 길로 돌아갔을 것이다.", type: "I" },
    ],
  },
  {
    id: 60,
    dimension: "EI",
    question: "다 같이 모여서 영화를 보기로 했을 때 당신의 스타일은?",
    options: [
      { text: "중간중간 소감 말하고 웃고 떠들면서 보는 게 재밌다.", type: "E" },
      { text: "볼 땐 조용히 보다가 끝나고 나서 얘기 나누는 게 좋다.", type: "NEUTRAL" },
      { text: "옆에 누가 있는 것보다 혼자 몰입해서 보는 게 최고다.", type: "I" },
    ],
  },
  {
    id: 61,
    dimension: "EI",
    question: "술 마시고 집에 들어가는 길, 갑자기 친구가 보고 싶어졌다.",
    options: [
      { text: "바로 전화 걸어서 '어디야? 잠깐 볼까?' 시도한다.", type: "E" },
      { text: "카톡으로 '잘 들어가~ 담에 보자' 정도만 남긴다.", type: "NEUTRAL" },
      { text: "귀찮아지니까 그냥 빨리 집 들어가서 눕고 싶다.", type: "I" },
    ],
  },
  {
    id: 62,
    dimension: "EI",
    question: "모임에서 1차 식사만 20명 규모로 크게 잡혔다.",
    options: [
      { text: "왁자지껄해서 명절 같고 최고! 테이블 다 돌며 인사한다.", type: "E" },
      { text: "내 양옆에 앉은 익숙한 멤버들과만 편하게 얘기한다.", type: "NEUTRAL" },
      { text: "시끄럽고 정신없어서 빨리 소규모로 쪼개졌으면 좋겠다.", type: "I" },
    ],
  },
  {
    id: 63,
    dimension: "EI",
    question: "친구가 '이번 주말에 내 다른 친구들도 같이 부를까?'라고 묻는다.",
    options: [
      { text: "사람 많을수록 재밌지! 완전 환영한다.", type: "E" },
      { text: "어떤 사람들인지 살짝 물어보고 괜찮으면 알겠다고 한다.", type: "NEUTRAL" },
      { text: "'그냥 우리끼리 편하게 보면 안 될까?' 망설여진다.", type: "I" },
    ],
  },
  {
    id: 64,
    dimension: "EI",
    question: "기분이 확 우울해졌을 때 제일 효과가 좋은 처방은?",
    options: [
      { text: "밖에 나가서 사람들 만나고 맛있는 거 먹으며 웃는다.", type: "E" },
      { text: "산책하며 바람 좀 쐬다가 기분 풀리면 연락한다.", type: "NEUTRAL" },
      { text: "불 끄고 이불 뒤집어쓰고 혼자 푹 자고 일어난다.", type: "I" },
    ],
  },
  {
    id: 65,
    dimension: "EI",
    question: "단톡방에 '오늘 저녁에 캠핑 가자!'라는 말도 안 되는 급번개가 떴다.",
    options: [
      { text: "일단 '콜!' 외치고 트렁크에 짐부터 싣기 시작한다.", type: "E" },
      { text: "다른 멤버들 반응 보다가 3팀 이상 모이면 따라간다.", type: "NEUTRAL" },
      { text: "너무 갑작스러워서 웃어넘기고 집에서 쉰다.", type: "I" },
    ],
  },
  {
    id: 66,
    dimension: "EI",
    question: "여행지에서 숙소 체크인할 때 프런트에 물어볼 게 생겼다.",
    options: [
      { text: "내가 대표로 가서 이것저것 살갑게 다 물어본다.", type: "E" },
      { text: "다른 사람이 가길 기다렸다가 안 가면 내가 다녀온다.", type: "NEUTRAL" },
      { text: "웬만하면 안내 책자 찾아보고 직접 물어보는 건 피한다.", type: "I" },
    ],
  },
  {
    id: 67,
    dimension: "EI",
    question: "회식 자리에서 상사나 선배가 분위기를 띄우라고 눈치를 준다.",
    options: [
      { text: "적절한 타이밍에 건배사나 농담으로 분위기를 휘어잡는다.", type: "E" },
      { text: "웃으며 옆 사람 술잔이나 채워주며 적당히 맞춘다.", type: "NEUTRAL" },
      { text: "못 본 척 고기만 열심히 씹으며 투명 인간 모드가 된다.", type: "I" },
    ],
  },
  {
    id: 68,
    dimension: "EI",
    question: "주말에 친구와 전화 통화를 시작하면 보통 얼마나 걸리나?",
    options: [
      { text: "별 얘기 안 해도 30분~1시간은 기본으로 훌쩍 간다.", type: "E" },
      { text: "용건 얘기하고 안부 조금 물으면 5~10분쯤 걸린다.", type: "NEUTRAL" },
      { text: "용건만 말하고 1분 안에 'ㅇㅇ 끊어~' 하고 끝낸다.", type: "I" },
    ],
  },
  {
    id: 69,
    dimension: "EI",
    question: "다 같이 캠핑 가서 설거지를 하러 개수대에 갔다.",
    options: [
      { text: "옆에서 설거지하는 다른 캠퍼나 멤버와 수다 떨며 씻는다.", type: "E" },
      { text: "같이 온 일행과만 가볍게 한두 마디 주고받으며 씻는다.", type: "NEUTRAL" },
      { text: "혼자 빠르게 뽀득뽀득 씻고 얼른 자리로 복귀한다.", type: "I" },
    ],
  },
  {
    id: 70,
    dimension: "EI",
    question: "나만의 '진짜 휴식'에 가장 가까운 표현은?",
    options: [
      { text: "사랑하는 사람들과 어울리며 즐겁게 에너지를 쓰는 것.", type: "E" },
      { text: "적당한 외출 후 집에 돌아와 편안하게 마무리하는 것.", type: "NEUTRAL" },
      { text: "외부 연락을 잠시 끊고 온전히 나 혼자 존재하는 것.", type: "I" },
    ],
  },
  {
    id: 71,
    dimension: "EI",
    question: "모임에 나갔는데 대화 주제가 내가 전혀 모르는 이야기뿐이다.",
    options: [
      { text: "'오 그게 뭐야?' 하며 적극적으로 끼어들어 질문을 쏟아낸다.", type: "E" },
      { text: "조용히 웃으며 듣다가 주제 바뀔 때 자연스럽게 낀다.", type: "NEUTRAL" },
      { text: "속으로 딴생각하면서 말없이 안주만 집어 먹는다.", type: "I" },
    ],
  },
  {
    id: 72,
    dimension: "EI",
    question: "친한 친구의 결혼식장! 식 시작 전 로비에서의 당신은?",
    options: [
      { text: "여기저기 아는 얼굴 찾아다니며 악수하고 수다 떤다.", type: "E" },
      { text: "아는 친구 한두 명과 구석에 서서 가볍게 얘기한다.", type: "NEUTRAL" },
      { text: "축의금만 빨리 내고 식장 안 맨 뒷자리에 앉아 있는다.", type: "I" },
    ],
  },
  {
    id: 73,
    dimension: "EI",
    question: "단톡방에 '다들 이 테스트 결과 공유해!'라는 메시지가 올라왔다.",
    options: [
      { text: "결과 나오자마자 제일 먼저 캡처해서 올리고 댓글을 유도한다.", type: "E" },
      { text: "몇 명 올리는 거 보고 나서 눈치껏 조용히 올린다.", type: "NEUTRAL" },
      { text: "혼자 결과만 확인하고 피식 웃고 끝낸다.", type: "I" },
    ],
  },
  {
    id: 74,
    dimension: "EI",
    question: "요놈스 멤버들과 1박 2일 여행을 갈 때 이동하는 차 안에서는?",
    options: [
      { text: "휴게소까지 쉬지 않고 노래 틀고 떠들어야 여행 맛이 난다.", type: "E" },
      { text: "처음엔 신나게 떠들다가 중간부턴 조용히 음악 듣는다.", type: "NEUTRAL" },
      { text: "타자마자 이어폰 꽂거나 창밖 보며 조용히 자고 싶다.", type: "I" },
    ],
  },
  {
    id: 75,
    dimension: "EI",
    question: "모임을 마치고 헤어질 때 마지막 인사를 하는 모습은?",
    options: [
      { text: "'다음 주에 또 봐!' 크게 외치며 끝까지 아쉬워한다.", type: "E" },
      { text: "짧게 손 흔들며 '조심해서 들어가~' 인사하고 돌아선다.", type: "NEUTRAL" },
      { text: "인사 끝내고 뒤돌아선 순간 안도의 한숨을 쉬며 편해진다.", type: "I" },
    ],
  },
  // ================= [2] S / N (감각 / 직관) 75문항 =================
  {
    id: 76,
    dimension: "SN",
    question: "캠핑장 도착해서 텐트를 치는데 설명서가 영어로 되어 있다.",
    options: [
      { text: "그림과 번호를 1번부터 순서대로 보며 폴대를 끼운다.", type: "S" },
      { text: "설명서 대충 보다가 막히면 그때 유튜브 검색해 본다.", type: "NEUTRAL" },
      { text: "설명서 안 보고 구조만 딱 봐도 '아 이렇게 끼우는 거네!' 감으로 조립한다.", type: "N" },
    ],
  },
  {
    id: 77,
    dimension: "SN",
    question: "요놈스 멤버들이 '태안에서 조개 100마리 잡기' 얘기를 한다.",
    options: [
      { text: "오늘 간조 시간 몇 시고 호미랑 장갑 몇 개 챙겼는지부터 체크한다.", type: "S" },
      { text: "일단 가서 잡히는 대로 잡지 뭐~ 적당히 준비한다.", type: "NEUTRAL" },
      { text: "'오늘 조개 싹쓸이해서 해물탕 맛집 차리면 대박 나겠다' 상상의 나래를 편다.", type: "N" },
    ],
  },
  {
    id: 78,
    dimension: "SN",
    question: "단톡방에 '어제 꿈에서 10억짜리 로또 맞는 꿈 꿨어!'라고 올라왔다.",
    options: [
      { text: "'개꿈이네, 현실은 출근이야' 하며 현실로 돌아오게 한다.", type: "S" },
      { text: "'오 대박! 이번 주 로또 한 장 사봐~' 가볍게 넘긴다.", type: "NEUTRAL" },
      { text: "'10억 되면 우리 다 같이 제주도에 펜션 짓고 살까?' 행복회로를 돌린다.", type: "N" },
    ],
  },
  {
    id: 79,
    dimension: "SN",
    question: "맛집을 고를 때 당신이 가장 중요하게 보는 기준은?",
    options: [
      { text: "실제 방문자 리뷰, 평점, 메뉴 가격, 주차 가능 여부.", type: "S" },
      { text: "가까운 곳에 있고 깔끔하면 무난하게 들어간다.", type: "NEUTRAL" },
      { text: "왠지 느낌 오는 외관, 사장님 포스, 숨은 고수 같은 분위기.", type: "N" },
    ],
  },
  {
    id: 80,
    dimension: "SN",
    question: "홍석찬 회장이 '올해 겨울 모임은 좀 특별하게 가자!'고 제안했다.",
    options: [
      { text: "'날짜, 인원, 예산부터 정확히 정해줘' 현실 조건을 먼저 묻는다.", type: "S" },
      { text: "'좋아, 다들 의견 모아봐' 하고 흐름을 지켜본다.", type: "NEUTRAL" },
      { text: "'드레스코드 맞추고 시상식도 열자!' 온갖 아이디어를 쏟아낸다.", type: "N" },
    ],
  },
  {
    id: 81,
    dimension: "SN",
    question: "모르는 길을 운전해서 갈 때 당신의 스타일은?",
    options: [
      { text: "내비게이션 안내대로 100m 앞 우회전, 차선까지 칼같이 지킨다.", type: "S" },
      { text: "큰 방향만 내비 보고 익숙해지면 감으로 운전한다.", type: "NEUTRAL" },
      { text: "'이쪽 골목으로 빠지면 더 빠를 것 같은데?' 나만의 지름길을 시도한다.", type: "N" },
    ],
  },
  {
    id: 82,
    dimension: "SN",
    question: "영화나 드라마를 보고 난 직후, 당신이 주로 하는 생각은?",
    options: [
      { text: "배우 연기, 현실성 있는 전개, 깔끔한 결말에 집중한다.", type: "S" },
      { text: "'재밌었다' 또는 '별로네' 한 줄 평으로 끝낸다.", type: "NEUTRAL" },
      { text: "숨은 복선, 결말 해석, '만약 내가 주인공이라면' 상상에 빠진다.", type: "N" },
    ],
  },
  {
    id: 83,
    dimension: "SN",
    question: "캠핑장에서 밤하늘의 별을 올려다볼 때 드는 생각은?",
    options: [
      { text: "'오 오늘 구름 없어서 별 진짜 잘 보이네. 사진 찍어야지.'", type: "S" },
      { text: "'별 예쁘다~' 5초 감상하고 다시 불멍으로 시선을 돌린다.", type: "NEUTRAL" },
      { text: "'저 별 어딘가에 외계인도 캠핑하고 있을까?' 우주를 상상한다.", type: "N" },
    ],
  },
  {
    id: 84,
    dimension: "SN",
    question: "새로운 가전제품을 샀을 때 사용법을 익히는 방법은?",
    options: [
      { text: "설명서 처음부터 꼼꼼히 읽고 주의사항까지 다 숙지한다.", type: "S" },
      { text: "자주 쓰는 기본 버튼만 눌러보며 대충 익힌다.", type: "NEUTRAL" },
      { text: "설명서 바로 버리고 '이 버튼 누르면 뭐가 되겠지' 직감으로 조작한다.", type: "N" },
    ],
  },
  {
    id: 85,
    dimension: "SN",
    question: "단톡방에서 '좀비 사태 터지면 우리 멤버 중 누가 제일 먼저 물릴까?' 주제가 나왔다.",
    options: [
      { text: "'좀비가 어딨냐, 쓸데없는 소리 말고 오늘 저녁 메뉴나 정하자.'", type: "S" },
      { text: "'글쎄~ 다들 비슷할 듯' 피식 웃고 넘어간다.", type: "NEUTRAL" },
      { text: "생존 역할 분담부터 마트 털이 동선까지 진지하게 시뮬레이션한다.", type: "N" },
    ],
  },
  {
    id: 86,
    dimension: "SN",
    question: "요리를 할 때 당신이 더 편하게 느끼는 방식은?",
    options: [
      { text: "레시피에 적힌 정확한 계량(큰술, g)과 조리 시간을 그대로 따른다.", type: "S" },
      { text: "기본 레시피만 참고하고 간은 먹어보며 적당히 맞춘다.", type: "NEUTRAL" },
      { text: "'이거 넣으면 맛있을 것 같은데?' 느낌 가는 대로 재료를 추가한다.", type: "N" },
    ],
  },
  {
    id: 87,
    dimension: "SN",
    question: "친구가 새 차를 샀다고 자랑한다. 제일 먼저 물어보는 것은?",
    options: [
      { text: "연비, 옵션, 가격, 출고 대기 기간 같은 현실 스펙.", type: "S" },
      { text: "'축하해! 차 예쁘네' 하고 승차감 정도만 가볍게 묻는다.", type: "NEUTRAL" },
      { text: "'이 차 타고 전국 일주 떠나면 진짜 낭만 있겠다!' 여행 그림부터 그린다.", type: "N" },
    ],
  },
  {
    id: 88,
    dimension: "SN",
    question: "멍때릴 때 머릿속에 주로 떠오르는 생각은?",
    options: [
      { text: "오늘 저녁 뭐 먹지, 내일 할 일, 카드값 같은 현실적인 생각.", type: "S" },
      { text: "아무 생각 없이 진짜 뇌를 비우고 멍하게 있는다.", type: "NEUTRAL" },
      { text: "10년 뒤 미래, 엉뚱한 가정, 끝없는 꼬리물기 상상.", type: "N" },
    ],
  },
  {
    id: 89,
    dimension: "SN",
    question: "대화할 때 내가 더 선호하는 상대방의 말투는?",
    options: [
      { text: "육하원칙에 맞춰 핵심과 팩트만 딱딱 정확하게 말하는 사람.", type: "S" },
      { text: "상황에 따라 적당히 섞어서 편하게 대화하는 사람.", type: "NEUTRAL" },
      { text: "비유도 잘 쓰고 아이디어를 퐁퐁 던지며 재밌게 떠드는 사람.", type: "N" },
    ],
  },
  {
    id: 90,
    dimension: "SN",
    question: "노래를 들을 때 당신의 귀에 먼저 꽂히는 것은?",
    options: [
      { text: "신나는 비트, 멜로디, 가수의 시원한 가창력.", type: "S" },
      { text: "전체적인 분위기만 좋으면 가사나 멜로디 다 상관없다.", type: "NEUTRAL" },
      { text: "가사 속에 담긴 깊은 의미와 머릿속에 그려지는 장면.", type: "N" },
    ],
  },
  {
    id: 91,
    dimension: "SN",
    question: "과거의 여행을 추억할 때 당신의 기억에 가장 선명한 것은?",
    options: [
      { text: "그날 먹은 식당 메뉴, 날씨, 이동했던 시간 같은 구체적 사실.", type: "S" },
      { text: "그냥 재밌었다는 큼직한 기억 몇 장만 남아 있다.", type: "NEUTRAL" },
      { text: "그때의 공기, 분위기, 막연하게 좋았던 감정과 느낌.", type: "N" },
    ],
  },
  {
    id: 92,
    dimension: "SN",
    question: "단톡방에 '10억 주고 평생 김치 못 먹기 vs 안 받기' 밸런스 게임이 올라왔다.",
    options: [
      { text: "'누가 10억을 주냐, 줘도 안 줄 텐데' 하고 현실 자각한다.", type: "S" },
      { text: "'당연히 10억이지' 짧게 하나 고르고 끝낸다.", type: "NEUTRAL" },
      { text: "김치 대체 식품부터 백김치·깍두기 허용 범위까지 진지하게 토론한다.", type: "N" },
    ],
  },
  {
    id: 93,
    dimension: "SN",
    question: "새로운 일을 시작할 때 당신이 가장 먼저 하는 것은?",
    options: [
      { text: "기존에 해봤던 방식이나 검증된 매뉴얼부터 찾아본다.", type: "S" },
      { text: "남들 하는 걸 대충 보고 비슷하게 따라 하면서 시작한다.", type: "NEUTRAL" },
      { text: "'완전 새로운 방식으로 해볼까?' 독창적인 아이디어를 짠다.", type: "N" },
    ],
  },
  {
    id: 94,
    dimension: "SN",
    question: "숲과 나무 중 당신의 눈이 먼저 가는 곳은?",
    options: [
      { text: "당장 내 눈앞에 있는 나무 한 그루의 디테일과 상태.", type: "S" },
      { text: "가까이 볼 땐 나무, 멀리서 볼 땐 숲으로 그때그때 다르다.", type: "NEUTRAL" },
      { text: "전체적인 숲의 흐름과 앞으로 펼쳐질 큰 그림.", type: "N" },
    ],
  },
  {
    id: 95,
    dimension: "SN",
    question: "친구에게 '그 사람 어때?'라고 들었을 때 내가 떠올리는 설명은?",
    options: [
      { text: "'키 크고 말투 차분하고 직장 어디 다니는 사람' 팩트 위주.", type: "S" },
      { text: "'괜찮은 사람 같던데, 무난해' 간단히 요약.", type: "NEUTRAL" },
      { text: "'왠지 속이 깊고 따뜻한 기운이 도는 사람' 느낌 위주.", type: "N" },
    ],
  },
  {
    id: 96,
    dimension: "SN",
    question: "장보기 목록을 챙겨 마트에 갔을 때 당신의 모습은?",
    options: [
      { text: "적어온 품목과 수량만 정확히 담고 바로 계산대로 향한다.", type: "S" },
      { text: "필요한 건 다 담고 눈에 띄는 간식 한두 개만 추가한다.", type: "NEUTRAL" },
      { text: "신상품 보면서 '이걸로 캠핑 요리 하나 창조할까?' 상상하다 카트가 넘친다.", type: "N" },
    ],
  },
  {
    id: 97,
    dimension: "SN",
    question: "사주나 타로, MBTI 같은 성향 테스트를 볼 때 당신의 태도는?",
    options: [
      { text: "'그냥 재미지, 근거 있는 과학은 아니잖아' 가볍게 본다.", type: "S" },
      { text: "맞는 말만 쏙쏙 믿고 안 맞는 건 웃고 넘긴다.", type: "NEUTRAL" },
      { text: "'와 소름 돋아! 이 해석의 의미가 뭘까?' 깊이 파고든다.", type: "N" },
    ],
  },
  {
    id: 98,
    dimension: "SN",
    question: "복권 한 장을 샀다. 추첨일 전날 밤 당신의 생각은?",
    options: [
      { text: "'어차피 1등 확률 814만 분의 1, 오천 원만 돼라' 현실적이다.", type: "S" },
      { text: "별 기대 없이 서랍에 넣어두고 추첨일 지나고 확인한다.", type: "NEUTRAL" },
      { text: "세금 떼고 실수령액 계산하며 집 사고 차 바꿀 상상까지 다 마친다.", type: "N" },
    ],
  },
  {
    id: 99,
    dimension: "SN",
    question: "아이들이 '엄마/아빠, 산타는 진짜 있어?'라고 진지하게 물었다.",
    options: [
      { text: "현실적으로 설명하거나 적당히 둘러대며 상황을 정리한다.", type: "S" },
      { text: "'네가 착한 일 하면 선물이 오겠지~' 무난하게 답한다.", type: "NEUTRAL" },
      { text: "북극 썰매 속도부터 굴뚝 통과 마법까지 세계관을 창조해 준다.", type: "N" },
    ],
  },
  {
    id: 100,
    dimension: "SN",
    question: "친구가 '나 이번에 카페 창업해 볼까?'라고 툭 던졌다.",
    options: [
      { text: "임대료, 인테리어 비용, 인건비, 주변 상권부터 꼼꼼히 따져본다.", type: "S" },
      { text: "'요즘 어렵다던데 잘 생각해 봐' 적당히 조언한다.", type: "NEUTRAL" },
      { text: "'테마는 뭘로 할 거야? 캠핑 콘셉트면 대박 나겠다!' 아이디어를 보탠다.", type: "N" },
    ],
  },
  {
    id: 101,
    dimension: "SN",
    question: "설명을 들을 때 더 이해가 잘 되는 방식은?",
    options: [
      { text: "구체적인 예시와 실제 숫자, 단계별 절차.", type: "S" },
      { text: "적당히 쉬운 말로 핵심만 짚어주는 설명.", type: "NEUTRAL" },
      { text: "전체 원리와 개념, 찰떡같은 비유.", type: "N" },
    ],
  },
  {
    id: 102,
    dimension: "SN",
    question: "인테리어를 바꿀 때 당신이 가장 먼저 보는 것은?",
    options: [
      { text: "치수, 수납공간, 청소하기 편한 실용적인 동선.", type: "S" },
      { text: "깔끔하고 질리지 않는 무난한 디자인.", type: "NEUTRAL" },
      { text: "집에 들어섰을 때 느껴지는 감성과 분위기.", type: "N" },
    ],
  },
  {
    id: 103,
    dimension: "SN",
    question: "단톡방에서 누군가 '요즘 AI가 다 해준다던데'라고 말을 꺼냈다.",
    options: [
      { text: "'그래서 당장 내 일이나 생활에 뭐가 편해지는데?' 실용성을 묻는다.", type: "S" },
      { text: "'신기하긴 하더라' 가볍게 맞장구친다.", type: "NEUTRAL" },
      { text: "'10년 뒤엔 진짜 영화처럼 로봇이랑 같이 살겠네' 미래를 그린다.", type: "N" },
    ],
  },
  {
    id: 104,
    dimension: "SN",
    question: "새로 산 옷이나 물건을 볼 때 당신의 시선은?",
    options: [
      { text: "원단 재질, 박음질 상태, 세탁 방법 같은 디테일.", type: "S" },
      { text: "전체적으로 괜찮고 나한테 잘 어울리는지 본다.", type: "NEUTRAL" },
      { text: "이걸 입고 어디로 여행 갈지, 어떤 코디가 어울릴지 상상한다.", type: "N" },
    ],
  },
  {
    id: 105,
    dimension: "SN",
    question: "친구가 '나 어제 귀신 본 것 같아'라고 무섭게 얘기한다.",
    options: [
      { text: "'피곤해서 헛것 본 거야. 그림자나 가로등 불빛이었겠지.'", type: "S" },
      { text: "'에이 설마~ 그래도 무섭네' 적당히 들어준다.", type: "NEUTRAL" },
      { text: "'어디서 봤는데? 진짜 영혼이 있는 걸까?' 흥미진진하게 듣는다.", type: "N" },
    ],
  },
  {
    id: 106,
    dimension: "SN",
    question: "여행 계획을 짤 때 당신이 더 신경 쓰는 부분은?",
    options: [
      { text: "실제 이동 시간, 휴무일, 예약 번호, 정확한 주소.", type: "S" },
      { text: "유명한 곳 몇 개만 찍어두고 나머지는 적당히 움직인다.", type: "NEUTRAL" },
      { text: "이번 여행의 콘셉트와 '거기서 느낄 낭만' 같은 큰 그림.", type: "N" },
    ],
  },
  {
    id: 107,
    dimension: "SN",
    question: "직장이나 일상에서 '당장 쓸 수 있는 꿀팁' vs '새로운 이론' 중 끌리는 것은?",
    options: [
      { text: "무조건 오늘 당장 써먹을 수 있는 현실 꿀팁.", type: "S" },
      { text: "둘 다 상황에 맞게 알면 좋은 것 같다.", type: "NEUTRAL" },
      { text: "원리를 깨닫고 사고가 확장되는 새로운 개념.", type: "N" },
    ],
  },
  {
    id: 108,
    dimension: "SN",
    question: "캠핑 불멍을 하다가 불씨가 하늘로 휙 날아가는 걸 봤다.",
    options: [
      { text: "'바람 부네. 텐트에 구멍 나기 전에 물 뿌리거나 조심해야지.'", type: "S" },
      { text: "잠깐 쳐다보다가 '불 잘 타네' 하고 고기나 뒤집는다.", type: "NEUTRAL" },
      { text: "'불씨도 저렇게 자유롭게 떠나는데 내 고민도 날아갔으면...' 감성에 젖는다.", type: "N" },
    ],
  },
  {
    id: 109,
    dimension: "SN",
    question: "주변 사람들이 나에게 자주 하는 칭찬은?",
    options: [
      { text: "'꼼꼼하고 현실적이다', '일 처리가 확실하다'", type: "S" },
      { text: "'무난하고 편하다', '균형을 잘 잡는다'", type: "NEUTRAL" },
      { text: "'아이디어가 기발하다', '생각이 깊고 독특하다'", type: "N" },
    ],
  },
  {
    id: 110,
    dimension: "SN",
    question: "요놈스 실버타운을 나중에 짓는다면 어떤 얘기가 먼저 나오나?",
    options: [
      { text: "'병원 가깝고 엘리베이터 있고 관리비 싼 곳이어야지.'", type: "S" },
      { text: "'나이 들어서 그때 가봐야 알지~' 웃으며 넘긴다.", type: "NEUTRAL" },
      { text: "'마당에 바베큐장 만들고 매일 밤 작은 축제 열자!' 로망을 그린다.", type: "N" },
    ],
  },
  {
    id: 111,
    dimension: "SN",
    question: "문서를 읽거나 기사를 볼 때 당신의 읽기 스타일은?",
    options: [
      { text: "숫자, 날짜, 핵심 팩트를 놓치지 않고 차례대로 읽는다.", type: "S" },
      { text: "제목이랑 첫 문단, 요약만 빠르게 훑는다.", type: "NEUTRAL" },
      { text: "행간의 의미와 이 뉴스가 앞으로 가져올 변화를 상상하며 읽는다.", type: "N" },
    ],
  },
  {
    id: 112,
    dimension: "SN",
    question: "친구와 대화하다가 갑자기 '근데 왜...' 하며 삼천포로 빠졌을 때?",
    options: [
      { text: "'아무튼 결론이 뭔데?' 원래 주제로 빠르게 돌아온다.", type: "S" },
      { text: "적당히 웃으면서 대화 흘러가는 대로 따라간다.", type: "NEUTRAL" },
      { text: "오히려 좋아! 꼬리에 꼬리를 물고 밤새 주제를 넓혀간다.", type: "N" },
    ],
  },
  {
    id: 113,
    dimension: "SN",
    question: "'나무'라는 단어를 들었을 때 가장 먼저 떠오르는 것은?",
    options: [
      { text: "초록색 잎사귀, 갈색 기둥, 공원이나 산에 있는 나무.", type: "S" },
      { text: "그냥 나무 이미지가 스쳐 지나간다.", type: "NEUTRAL" },
      { text: "그늘, 세월, 성장, 쉼터 같은 추상적인 이미지.", type: "N" },
    ],
  },
  {
    id: 114,
    dimension: "SN",
    question: "새로운 식당에서 시그니처 메뉴를 시킬 때 당신은?",
    options: [
      { text: "후기 제일 많고 실패 없는 베스트 메뉴로 주문한다.", type: "S" },
      { text: "일행이 고른 거랑 겹치지 않게 무난한 걸 시킨다.", type: "NEUTRAL" },
      { text: "이름이 특이하거나 한 번도 안 먹어본 메뉴에 도전한다.", type: "N" },
    ],
  },
  {
    id: 115,
    dimension: "SN",
    question: "비 오는 날 창밖을 보며 드는 생각은?",
    options: [
      { text: "'아 빨래 안 마르겠네. 차 막히고 신발 젖겠다.'", type: "S" },
      { text: "'비 오네~ 오늘 파전에 막걸리나 먹을까.'", type: "NEUTRAL" },
      { text: "'빗소리 묘하게 쓸쓸하네... 옛날 생각난다' 감상에 잠긴다.", type: "N" },
    ],
  },
  {
    id: 116,
    dimension: "SN",
    question: "단톡방에서 누군가 뜬구름 잡는 사업 아이디어를 얘기한다.",
    options: [
      { text: "'초기 자본이랑 마진율 안 맞을 것 같은데?' 현실을 짚는다.", type: "S" },
      { text: "'재밌긴 하네~ 잘 되면 한턱 쏴' 하고 넘긴다.", type: "NEUTRAL" },
      { text: "'여기에 이런 기능까지 붙이면 진짜 대박 날 듯!' 같이 살을 붙인다.", type: "N" },
    ],
  },
  {
    id: 117,
    dimension: "SN",
    question: "내가 더 믿는 것은?",
    options: [
      { text: "내가 직접 눈으로 보고 겪은 확실한 경험.", type: "S" },
      { text: "경험도 중요하지만 가끔은 직감도 참고한다.", type: "NEUTRAL" },
      { text: "설명하긴 어렵지만 강하게 오는 나의 촉과 직감.", type: "N" },
    ],
  },
  {
    id: 118,
    dimension: "SN",
    question: "유튜브 알고리즘을 볼 때 더 손이 가는 영상은?",
    options: [
      { text: "생활 꿀팁, 맛집 리뷰, 제품 비교, 실제 브이로그.", type: "S" },
      { text: "그냥 썸네일 재밌어 보이고 짧은 쇼츠 아무거나.", type: "NEUTRAL" },
      { text: "우주 미스터리, 역사 비화, 미래 예측, 영화 해석.", type: "N" },
    ],
  },
  {
    id: 119,
    dimension: "SN",
    question: "오랜만에 동창회를 가기 전, 머릿속에 드는 생각은?",
    options: [
      { text: "'어디서 몇 시에 모이고 옷 뭐 입고 가지?'", type: "S" },
      { text: "'오랜만에 얼굴들 보면 재밌겠네' 가볍게 생각한다.", type: "NEUTRAL" },
      { text: "'10년 만에 보면 분위기가 얼마나 변했을까? 기분이 묘하겠네.'", type: "N" },
    ],
  },
  {
    id: 120,
    dimension: "SN",
    question: "선물을 고를 때 당신이 더 중요하게 생각하는 것은?",
    options: [
      { text: "상대가 실제로 매일 쓸 수 있는 실용적인 물건.", type: "S" },
      { text: "호불호 없는 기프티콘이나 무난한 선물 세트.", type: "NEUTRAL" },
      { text: "의미와 스토리가 담겨 있어서 오래 기억에 남는 선물.", type: "N" },
    ],
  },
  {
    id: 121,
    dimension: "SN",
    question: "어떤 일을 맡았을 때 나를 가장 답답하게 만드는 지시는?",
    options: [
      { text: "'느낌 있게, 알아서 센스껏 좀 해봐' 같은 추상적 지시.", type: "S" },
      { text: "지시가 너무 길어서 요점이 뭔지 한 번에 안 들어올 때.", type: "NEUTRAL" },
      { text: "'원래 하던 대로 토씨 하나 안 틀리고 똑같이 해' 같은 경직된 지시.", type: "N" },
    ],
  },
  {
    id: 122,
    dimension: "SN",
    question: "박물관이나 전시회에 갔을 때 당신의 감상법은?",
    options: [
      { text: "작품 옆 설명 패널을 읽으며 연도와 기법을 정확히 확인한다.", type: "S" },
      { text: "맘에 드는 작품 앞에서 사진 한 장 찍고 천천히 둘러본다.", type: "NEUTRAL" },
      { text: "작가가 무슨 마음으로 이걸 그렸을지 나만의 해석에 빠진다.", type: "N" },
    ],
  },
  {
    id: 123,
    dimension: "SN",
    question: "길을 가다가 특이한 구름 모양을 발견했다.",
    options: [
      { text: "'구름 신기하네' 하고 바로 앞길 보며 걷는다.", type: "S" },
      { text: "사진 한 번 찍고 바로 주머니에 넣는다.", type: "NEUTRAL" },
      { text: "'강아지가 솜사탕 물고 날아가는 것 같아!' 한참 쳐다본다.", type: "N" },
    ],
  },
  {
    id: 124,
    dimension: "SN",
    question: "캠핑 장비를 새로 살 때 당신의 고민 포인트는?",
    options: [
      { text: "무게, 수납 부피, 방수 수치, 설치 소요 시간.", type: "S" },
      { text: "가격 적당하고 남들이 많이 쓰는 인기 모델.", type: "NEUTRAL" },
      { text: "텐트 안에 앉았을 때 그려지는 감성적인 분위기.", type: "N" },
    ],
  },
  {
    id: 125,
    dimension: "SN",
    question: "친구가 '만약 내일 지구가 멸망하면 뭐 할 거야?'라고 물었다.",
    options: [
      { text: "'그런 일 안 일어나니까 걱정 마. 일단 밥 먹자.'", type: "S" },
      { text: "'맛있는 거나 실컷 먹고 자야지~' 짧게 답한다.", type: "NEUTRAL" },
      { text: "진짜로 일어날 것처럼 마지막 하루의 시간표까지 진지하게 짠다.", type: "N" },
    ],
  },
  {
    id: 126,
    dimension: "SN",
    question: "내가 더 잘 기억하는 것은?",
    options: [
      { text: "정확한 날짜, 장소, 누가 무슨 옷을 입었는지.", type: "S" },
      { text: "꼭 기억해야 할 중요한 일정 정도만 기억한다.", type: "NEUTRAL" },
      { text: "사람들이 나눴던 대화의 흐름과 그때의 기분.", type: "N" },
    ],
  },
  {
    id: 127,
    dimension: "SN",
    question: "운동이나 게임을 배울 때 나의 스타일은?",
    options: [
      { text: "기본 자세와 룰을 처음부터 정석대로 반복 연습한다.", type: "S" },
      { text: "기본만 배우고 나머지는 직접 해가며 익힌다.", type: "NEUTRAL" },
      { text: "'이렇게 응용하면 더 재밌겠는데?' 변칙 플레이부터 시도한다.", type: "N" },
    ],
  },
  {
    id: 128,
    dimension: "SN",
    question: "단톡방에 누군가 긴 장문의 글을 올렸다.",
    options: [
      { text: "꼼꼼히 읽으면서 날짜나 금액에 틀린 게 없는지 확인한다.", type: "S" },
      { text: "대충 훑어보고 핵심 내용만 이해하고 끝낸다.", type: "NEUTRAL" },
      { text: "'이 글을 쓴 진짜 의도가 뭐지?' 숨은 속내를 유추한다.", type: "N" },
    ],
  },
  {
    id: 129,
    dimension: "SN",
    question: "시간이 남아 혼자 공원을 걸을 때 당신의 모습은?",
    options: [
      { text: "걸음 수, 운동 시간, 주변 풍경을 현실적으로 관찰하며 걷는다.", type: "S" },
      { text: "그냥 기분 전환 겸 가볍게 음악 들으며 걷는다.", type: "NEUTRAL" },
      { text: "머릿속으로 혼자 영화 한 편 찍으며 깊은 사색에 빠진다.", type: "N" },
    ],
  },
  {
    id: 130,
    dimension: "SN",
    question: "어려운 문제를 만났을 때 해결 방식은?",
    options: [
      { text: "하나씩 원인을 짚어가며 차근차근 현실적으로 푼다.", type: "S" },
      { text: "해보다 안 되면 아는 사람한테 물어보고 해결한다.", type: "NEUTRAL" },
      { text: "한 발짝 떨어져서 전체를 보다가 갑자기 번뜩이는 해법을 찾는다.", type: "N" },
    ],
  },
  {
    id: 131,
    dimension: "SN",
    question: "집을 알아볼 때 가장 먼저 따지는 것은?",
    options: [
      { text: "실평수, 주차 대수, 학군, 교통, 정확한 매매가.", type: "S" },
      { text: "예산 안에서 가장 무난하고 깨끗한 집.", type: "NEUTRAL" },
      { text: "앞으로 이 동네가 어떻게 변할지 미래 가치와 채광 분위기.", type: "N" },
    ],
  },
  {
    id: 132,
    dimension: "SN",
    question: "책을 고를 때 더 손이 가는 분야는?",
    options: [
      { text: "실용서, 재테크, 요리, 실제 사례가 담긴 에세이.", type: "S" },
      { text: "베스트셀러 중에서 가볍게 읽기 좋은 책.", type: "NEUTRAL" },
      { text: "판타지 소설, 인문학, 철학, 심리학, SF.", type: "N" },
    ],
  },
  {
    id: 133,
    dimension: "SN",
    question: "누군가 '사과'라고 말하면 머릿속에 먼저 뜨는 것은?",
    options: [
      { text: "빨갛고 아삭한 과일 사과.", type: "S" },
      { text: "과일일 수도 있고 '미안해'일 수도 있겠다 싶다.", type: "NEUTRAL" },
      { text: "백설공주, 뉴턴의 만유인력, 애플 로고 등 연상되는 이미지.", type: "N" },
    ],
  },
  {
    id: 134,
    dimension: "SN",
    question: "대화할 때 '만약에...'라는 말을 얼마나 자주 쓰나?",
    options: [
      { text: "거의 안 쓴다. 일어나지 않은 일은 생각 안 한다.", type: "S" },
      { text: "가끔 재밌는 얘기 나올 때만 맞장구치며 쓴다.", type: "NEUTRAL" },
      { text: "입에 달고 산다. 상상하는 것 자체가 너무 재밌다.", type: "N" },
    ],
  },
  {
    id: 135,
    dimension: "SN",
    question: "사진을 찍을 때 당신이 중요하게 생각하는 것은?",
    options: [
      { text: "초점이 맞고 밝기가 적당하며 모두가 잘 나오는 것.", type: "S" },
      { text: "그냥 대충 찍어서 추억으로 남기는 것.", type: "NEUTRAL" },
      { text: "구도와 색감이 남다르고 그 순간의 감성이 느껴지는 것.", type: "N" },
    ],
  },
  {
    id: 136,
    dimension: "SN",
    question: "일상에서 반복되는 루틴(출근, 식사 등)을 대하는 태도는?",
    options: [
      { text: "익숙하고 안정적이라 마음 편하고 효율적이다.", type: "S" },
      { text: "크게 좋지도 싫지도 않고 그냥 그러려니 하며 산다.", type: "NEUTRAL" },
      { text: "금방 지루해져서 가끔 새로운 변화나 자극을 찾는다.", type: "N" },
    ],
  },
  {
    id: 137,
    dimension: "SN",
    question: "누가 나에게 '미래가 어떻게 될 것 같아?'라고 묻는다면?",
    options: [
      { text: "'그걸 어떻게 알아, 오늘 하루나 잘 살자.'", type: "S" },
      { text: "'좋은 방향으로 흘러가겠지~' 무난하게 넘긴다.", type: "NEUTRAL" },
      { text: "현재 흐름을 근거로 여러 가지 시나리오를 펼쳐 보인다.", type: "N" },
    ],
  },
  {
    id: 138,
    dimension: "SN",
    question: "맛집을 다녀온 후 친구에게 후기를 말해줄 때 당신은?",
    options: [
      { text: "'고기 두께가 좋고 반찬 7가지에 된장찌개가 무료더라.'", type: "S" },
      { text: "'괜찮았어, 한 번쯤 가볼 만해' 한 줄로 끝.", type: "NEUTRAL" },
      { text: "'입에 넣자마자 사르르 녹으면서 뭔가 추억이 떠오르는 맛이야.'", type: "N" },
    ],
  },
  {
    id: 139,
    dimension: "SN",
    question: "내 머릿속의 생각 정리는 주로 어떤 모습인가?",
    options: [
      { text: "파일 폴더처럼 순서와 사실이 깔끔하게 정리되어 있다.", type: "S" },
      { text: "필요한 것만 대충 꺼내 쓰고 평소엔 크게 신경 안 쓴다.", type: "NEUTRAL" },
      { text: "거미줄처럼 온갖 아이디어가 서로 연결되어 튀어 오른다.", type: "N" },
    ],
  },
  {
    id: 140,
    dimension: "SN",
    question: "운전 중에 신호 대기를 하고 있을 때 당신은?",
    options: [
      { text: "앞차 브레이크등과 신호 바뀌는 타이밍에 집중한다.", type: "S" },
      { text: "라디오나 음악 들으며 가볍게 기다린다.", type: "NEUTRAL" },
      { text: "옆 차 운전자 인생을 상상하거나 엉뚱한 생각을 한다.", type: "N" },
    ],
  },
  {
    id: 141,
    dimension: "SN",
    question: "새로운 앱이나 기기를 처음 쓸 때 당신은?",
    options: [
      { text: "안내 문구나 튜토리얼을 다 보고 나서 사용한다.", type: "S" },
      { text: "자주 쓰는 기능 한두 개만 익혀서 쓴다.", type: "NEUTRAL" },
      { text: "튜토리얼 바로 건너뛰기 누르고 막 눌러보며 익힌다.", type: "N" },
    ],
  },
  {
    id: 142,
    dimension: "SN",
    question: "누군가의 농담이나 드립을 들었을 때 반응은?",
    options: [
      { text: "'그게 말이 되냐 ㅋㅋ' 현실 기준으로 웃는다.", type: "S" },
      { text: "재밌으면 웃고 안 웃기면 그냥 넘어간다.", type: "NEUTRAL" },
      { text: "그 드립에 세계관을 확장해서 더 큰 헛소리로 받아친다.", type: "N" },
    ],
  },
  {
    id: 143,
    dimension: "SN",
    question: "캠핑 가서 밤에 들리는 풀벌레 소리에 대한 생각은?",
    options: [
      { text: "'귀뚜라미 소리 크네. 잠귀 밝으면 귀마개 필요하겠다.'", type: "S" },
      { text: "'자연 소리 좋네~' 잠깐 느끼고 잠든다.", type: "NEUTRAL" },
      { text: "'벌레들도 자기들끼리 오늘 하루 수다 떨고 있나 봐.'", type: "N" },
    ],
  },
  {
    id: 144,
    dimension: "SN",
    question: "내가 더 편안하게 느끼는 대화 주제는?",
    options: [
      { text: "요즘 물가, 맛집, 여행 후기, 실제 있었던 일.", type: "S" },
      { text: "그날 분위기 따라 아무 주제나 상관없다.", type: "NEUTRAL" },
      { text: "인생관, 심리, 상상의 세계, 미래 이야기.", type: "N" },
    ],
  },
  {
    id: 145,
    dimension: "SN",
    question: "물건을 조립할 때 남는 나사 하나를 발견했다.",
    options: [
      { text: "설명서 다시 펼쳐서 어디 빠졌는지 끝까지 찾아 끼운다.", type: "S" },
      { text: "흔들어보고 튼튼하면 그냥 예비 부품으로 둔다.", type: "NEUTRAL" },
      { text: "'원래 하나쯤은 서비스로 남는 거지!' 대수롭지 않게 넘긴다.", type: "N" },
    ],
  },
  {
    id: 146,
    dimension: "SN",
    question: "꿈을 꿨을 때 보통 어떤 편인가?",
    options: [
      { text: "꿈을 잘 안 꾸거나 깨자마자 바로 잊어버린다.", type: "S" },
      { text: "가끔 아주 특이한 꿈만 잠깐 기억난다.", type: "NEUTRAL" },
      { text: "영화 같은 생생한 꿈을 자주 꾸고 의미까지 찾아본다.", type: "N" },
    ],
  },
  {
    id: 147,
    dimension: "SN",
    question: "단톡방에서 '옛날에 우리가 갔던 그 펜션 기억나?'라고 물었다.",
    options: [
      { text: "'그때 고기 굽다 탄 데 아니야?' 구체적 사건이 떠오른다.", type: "S" },
      { text: "'어렴풋이 기억나는 것 같기도 하고~' 애매하다.", type: "NEUTRAL" },
      { text: "'아 그때 우리 진짜 행복했었지~' 분위기와 감정이 떠오른다.", type: "N" },
    ],
  },
  {
    id: 148,
    dimension: "SN",
    question: "새로운 프로젝트나 모임을 기획할 때 나의 강점은?",
    options: [
      { text: "실현 가능성 점검, 예산 관리, 빈틈없는 디테일.", type: "S" },
      { text: "중간에서 적당히 조율하며 안정적으로 굴러가게 돕는 것.", type: "NEUTRAL" },
      { text: "남들이 생각 못 한 기발한 콘셉트와 방향 제시.", type: "N" },
    ],
  },
  {
    id: 149,
    dimension: "SN",
    question: "친구가 '나 머리 스타일 바꿀까 고민 중이야'라고 한다.",
    options: [
      { text: "'얼굴형이랑 평소 관리하기 편한 스타일로 해.'", type: "S" },
      { text: "'지금도 괜찮은데 기분 전환 겸 해봐~'", type: "NEUTRAL" },
      { text: "'완전 파격적으로 해보면 이미지 확 변하고 멋있겠다!'", type: "N" },
    ],
  },
  {
    id: 150,
    dimension: "SN",
    question: "세상을 바라보는 나의 기본 태도는?",
    options: [
      { text: "눈앞의 현실을 있는 그대로 받아들이고 충실히 산다.", type: "S" },
      { text: "현실에 발 딛고 살되 가끔은 꿈도 꾼다.", type: "NEUTRAL" },
      { text: "현실 너머의 가능성과 아직 오지 않은 미래를 꿈꾼다.", type: "N" },
    ],
  },
  // ================= [3] T / F (사고 / 감정) 75문항 =================
  {
    id: 151,
    dimension: "TF",
    question: "홍석찬 회장이 159만 원짜리 에어텐트를 치다 부부싸움으로 2시간이 걸렸다.",
    options: [
      { text: "펌프 충전 안 해갔어? 감압밸브부터 체크했어야지.", type: "T" },
      { text: "일단 텐트 다 쳤으면 맥주나 한 캔 따고 얘기하자.", type: "NEUTRAL" },
      { text: "아이고 둘 다 고생했네... 화해는 했어?", type: "F" },
    ],
  },
  {
    id: 152,
    dimension: "TF",
    question: "채희영이 8만 원짜리 200W 고속충전기를 샀다고 자랑한다.",
    options: [
      { text: "니 폰 최대 충전 25W인데 오버스펙 아니냐?", type: "T" },
      { text: "오 충전기 좋네~ 하고 무난하게 넘긴다.", type: "NEUTRAL" },
      { text: "집에서 한곳에 꽂아 쓰면 깔끔하고 좋겠네! 잘 샀어~", type: "F" },
    ],
  },
  {
    id: 153,
    dimension: "TF",
    question: "초등학생 아들이 '쥐가 소 타고 1등 한 건 반칙이야!'라며 울고 있다.",
    options: [
      { text: "소 타고 가다 뛰어내린 건 쥐의 전략이야. 반칙은 아니지.", type: "T" },
      { text: "일단 젤리 하나 쥐여주면서 관심사를 돌린다.", type: "NEUTRAL" },
      { text: "우리 아들 속상했구나~ 쥐가 너무 얌체 같았지?", type: "F" },
    ],
  },
  {
    id: 154,
    dimension: "TF",
    question: "차선 3개를 한 번에 끼어든 차 때문에 다투는데 '급하면 6차선도 가지'라고 한다.",
    options: [
      { text: "도로교통법 위반이고 블박 신고하면 과태료 감이야.", type: "T" },
      { text: "둘 다 말투가 웃겨서 조용히 싸움 구경만 한다.", type: "NEUTRAL" },
      { text: "얼마나 급했으면 그랬을까 싶다가도 많이 놀랐겠네.", type: "F" },
    ],
  },
  {
    id: 155,
    dimension: "TF",
    question: "쿠팡 유출 보상 5천 원 쿠폰을 쓰면 집단소송에서 제외된다는 경고 글이 떴다.",
    options: [
      { text: "약관상 합의 간주 조항 때문에 배상 청구권이 소멸될 수 있어.", type: "T" },
      { text: "귀찮아서 쿠폰도 안 쓰고 소송도 안 하고 지켜본다.", type: "NEUTRAL" },
      { text: "정제 진짜 똑똑하다! 우리 챙겨주려고 글 써주고 감동이야.", type: "F" },
    ],
  },
  {
    id: 156,
    dimension: "TF",
    question: "박현석이 독감에 걸려 링거를 맞고 출근했다며 김창희가 걱정한다.",
    options: [
      { text: "휴가 못 내면 마스크 꼭 끼고 수분 섭취 많이 해.", type: "T" },
      { text: "단톡방에 '어이구..' 이모티콘 하나만 남긴다.", type: "NEUTRAL" },
      { text: "아픈데 출근까지 해서 어떡해 ㅠㅠ 맛있는 거 사줘라!", type: "F" },
    ],
  },
  {
    id: 157,
    dimension: "TF",
    question: "할로윈 날, 율이가 얼굴 분장이 맘에 안 든다고 울어서 다 지워버렸다.",
    options: [
      { text: "애가 싫다는데 억지로 하면 스트레스야. 다른 캐릭터로 대체하자.", type: "T" },
      { text: "어차피 사탕만 주면 애들 금방 울음 그친다.", type: "NEUTRAL" },
      { text: "경완이 아침부터 열심히 준비했는데 속상했겠다 ㅠㅠ", type: "F" },
    ],
  },
  {
    id: 158,
    dimension: "TF",
    question: "김창희가 '맘이 복잡해서 갑자기 고성 바다 왔어'라며 사진을 올렸다.",
    options: [
      { text: "고성 호우주의보 예보 있던데 실내 코스로 동선 짜.", type: "T" },
      { text: "사진 예쁘네~ 하고 좋아요만 누르고 내린다.", type: "NEUTRAL" },
      { text: "맘 복잡할 땐 바다지! 맛있는 거 먹고 힐링하고 와~", type: "F" },
    ],
  },
  {
    id: 159,
    dimension: "TF",
    question: "박경완이 아이와 줄넘기 400개 내기를 했다가 403개 성공해서 선물을 사주게 됐다.",
    options: [
      { text: "초1 기록을 과소평가했네. 다음부턴 500개로 높여야 해.", type: "T" },
      { text: "그래서 무슨 선물 사주기로 했는지 가격이 궁금하다.", type: "NEUTRAL" },
      { text: "우와 율이 대단하다! 끝까지 해낸 게 너무 기특해.", type: "F" },
    ],
  },
  {
    id: 160,
    dimension: "TF",
    question: "마진옥(징가)이 영월 가려다 창원 갔다가 양양으로 실시간 출장 코스가 바뀌었다.",
    options: [
      { text: "동선이 전국 일주인데? 유류비랑 출장 수당 청구 꼭 해!", type: "T" },
      { text: "'와 진짜 바쁘게 사네 ㅋㅋ' 한 줄 치고 끝낸다.", type: "NEUTRAL" },
      { text: "고생이 많다 ㅠㅠ 그래도 웃어넘기는 게 너무 멋있어!", type: "F" },
    ],
  },
  {
    id: 161,
    dimension: "TF",
    question: "홍석찬 회장이 밤에 드라마를 보며 울다 걸려서 '홍울보'가 되었다.",
    options: [
      { text: "작가가 눈물 뽑으려고 전형적인 신파 연출을 넣었네.", type: "T" },
      { text: "드라마 제목 검색해 보고 놀릴 타이밍만 잰다.", type: "NEUTRAL" },
      { text: "마음 여리고 감수성 풍부하시네! 나도 그 장면에서 울었어.", type: "F" },
    ],
  },
  {
    id: 162,
    dimension: "TF",
    question: "김미연이 펜션에서 돌아온 뒤 아이 옷인 줄 알고 비품을 챙겨왔다고 고백했다.",
    options: [
      { text: "사장님께 먼저 전화해서 착불인지 선불인지 확인하고 보내드려.", type: "T" },
      { text: "단톡방에 'ㅋㅋㅋㅋㅋ'만 10개 보내고 구경한다.", type: "NEUTRAL" },
      { text: "미연이 표정 상상하니 너무 귀엽고 웃기다!", type: "F" },
    ],
  },
  {
    id: 163,
    dimension: "TF",
    question: "개준민이 장인어른(외할아버지) 상으로 예약한 숙소 환불이 안 된다고 올렸다.",
    options: [
      { text: "사망진단서 제출하면 규정상 전액 환불받을 수 있어!", type: "T" },
      { text: "누가 대신 갈 사람 없나 단톡방 눈치만 슬쩍 본다.", type: "NEUTRAL" },
      { text: "삼가 고인의 명복을 빕니다 ㅠㅠ 상심이 크시겠네...", type: "F" },
    ],
  },
  {
    id: 164,
    dimension: "TF",
    question: "회장이 '회비 5만 원 큰돈 아닙니다. 다른 의견 안 받습니다'라고 공지했다.",
    options: [
      { text: "모임 형평성 차원에서 회비 기준을 통일하는 게 맞지.", type: "T" },
      { text: "일단 조용히 입금하고 가만히 있는다.", type: "NEUTRAL" },
      { text: "말투가 너무 딱딱해서 상처받는 사람 생기겠다...", type: "F" },
    ],
  },
  {
    id: 165,
    dimension: "TF",
    question: "박경완이 아이와 줄넘기하다가 발목 인대가 찢어져 깁스를 했다.",
    options: [
      { text: "초기 48시간 냉찜질 필수고 최소 3주는 고정해야 해.", type: "T" },
      { text: "어느 정형외과 갔는지, 다닐 만한지 슬쩍 물어본다.", type: "NEUTRAL" },
      { text: "얼마나 아팠어 ㅠㅠ 집에서 푹 쉬어!", type: "F" },
    ],
  },
  {
    id: 166,
    dimension: "TF",
    question: "채희영이 러닝 6km를 무리하게 뛰다가 발바닥 피로골절이 왔다.",
    options: [
      { text: "갑자기 6km를 뛴 게 원인이지. 점진적으로 늘렸어야 해.", type: "T" },
      { text: "'그러게 왜 갑자기 뛰었어 ㅋㅋ' 하며 파스나 권한다.", type: "NEUTRAL" },
      { text: "열심히 운동하려다 다쳐서 속상하겠다 ㅠㅠ 빨리 나아!", type: "F" },
    ],
  },
  {
    id: 167,
    dimension: "TF",
    question: "박현석이 '창희씨 내 폰 카메라 색감이 이상해요'라며 교체를 어필한다.",
    options: [
      { text: "배터리 효율 80% 이하면 교체 시기 맞네. 필터 초기화해 봐.", type: "T" },
      { text: "둘이 알콩달콩 빌드업하는 거 재밌어서 구경한다.", type: "NEUTRAL" },
      { text: "그동안 고생 많았는데 새 폰 하나 딱 사주면 좋겠다~", type: "F" },
    ],
  },
  {
    id: 168,
    dimension: "TF",
    question: "밤 12시 넘어 혼자만 집에 데려오자 율이가 서럽게 엉엉 울었다.",
    options: [
      { text: "다음 날 스케줄 생각하면 자정 전 귀가가 합리적이지.", type: "T" },
      { text: "나도 그 시간에 집에 갔으면 대충 씻고 뻗었을 듯.", type: "NEUTRAL" },
      { text: "형아랑 더 놀고 싶었는데 혼자 와서 얼마나 서러웠을까 ㅠㅠ", type: "F" },
    ],
  },
  {
    id: 169,
    dimension: "TF",
    question: "단톡방 '좋은 남편 점수표' 짤을 보고 채희영이 박현석에게 80점을 줬다.",
    options: [
      { text: "항목 기준이 주관적이고 가중치가 불균형한 밈이야.", type: "T" },
      { text: "내 점수가 몇 점인지 속으로 계산해 보고 입 다문다.", type: "NEUTRAL" },
      { text: "현석씨 잘 챙겨주는데 너무 박하게 줬다! 서운하겠어~", type: "F" },
    ],
  },
  {
    id: 170,
    dimension: "TF",
    question: "샤브샤브 먹고 왔다는 박경완에게 전정제가 '실속 없는 거 먹었네'라고 했다.",
    options: [
      { text: "원가율 따지면 고깃집보다 샤브샤브가 마진이 높긴 해.", type: "T" },
      { text: "그래도 칼국수랑 죽까지 먹으면 배는 부르지 뭐.", type: "NEUTRAL" },
      { text: "맛있게 먹고 온 사람한테 왜 그래! 너무해!", type: "F" },
    ],
  },
  {
    id: 171,
    dimension: "TF",
    question: "이영미 누나가 '석찬이가 나 버리고 혼자 먼저 출발했더라'며 서운해한다.",
    options: [
      { text: "예약 시간 맞추려면 선발대가 먼저 가는 게 효율적이긴 해.", type: "T" },
      { text: "부부 싸움에 끼면 곤란하니 조용히 물만 마신다.", type: "NEUTRAL" },
      { text: "아무리 그래도 같이 가야지 언니 엄청 섭섭했겠네 ㅠㅠ", type: "F" },
    ],
  },
  {
    id: 172,
    dimension: "TF",
    question: "나원주가 술 취해 따릉이 타려다 헤매서 선영 누나랑 준서가 찾아왔다.",
    options: [
      { text: "음주 후 자전거 주행은 처벌 대상이고 낙상 위험이 커.", type: "T" },
      { text: "원주 형 어제도 꽤 마셨나 보네 ㅋㅋ 하고 넘긴다.", type: "NEUTRAL" },
      { text: "밤늦게 찾으러 다니느라 얼마나 놀라고 고생했어 ㅠㅠ", type: "F" },
    ],
  },
  {
    id: 173,
    dimension: "TF",
    question: "박경완이 아이 건강을 위해 과자·탕수육 다 끊고 한식만 먹인다고 선언했다.",
    options: [
      { text: "성장기엔 극단적 제한보다 당류만 줄이고 운동을 늘려야 해.", type: "T" },
      { text: "'과연 며칠 갈까...' 속으로 내기나 걸어본다.", type: "NEUTRAL" },
      { text: "좋아하는 거 못 먹어서 어떡해 ㅠㅠ 엄마도 고생이네!", type: "F" },
    ],
  },
  {
    id: 174,
    dimension: "TF",
    question: "채희영이 인터넷으로 시킨 과일 선물 세트 상태가 안 좋다고 속상해한다.",
    options: [
      { text: "도매시장 통해 당도 선별 확인하고 샘플 1박스 먼저 시켜봐.", type: "T" },
      { text: "요즘 과일값 비싸서 고르기 힘들긴 하지~ 하고 넘긴다.", type: "NEUTRAL" },
      { text: "선물할 건데 상태 안 좋아서 엄청 속상했겠다 ㅠㅠ", type: "F" },
    ],
  },
  {
    id: 175,
    dimension: "TF",
    question: "전정제가 회사 구내식당 특식 사진을 올리자 채희영이 부러워한다.",
    options: [
      { text: "사내 식대 지원 단가가 높아서 가성비가 압도적이네.", type: "T" },
      { text: "사진 보고 '맛있겠다' 생각하고 내 점심이나 고민한다.", type: "NEUTRAL" },
      { text: "매일 고생하는데 회사 밥이라도 잘 나와서 다행이야!", type: "F" },
    ],
  },
  {
    id: 176,
    dimension: "TF",
    question: "김창희가 태안 가는 길에 차가 막혀 1시간 반 동안 7km 움직였다고 지쳐한다.",
    options: [
      { text: "서해안고속도로 정체 구간 피하려면 국도로 우회해야 돼.", type: "T" },
      { text: "내비 켜보고 우리 집도 막히나 확인만 한다.", type: "NEUTRAL" },
      { text: "좁은 차 안에서 답답해서 어떡해 ㅠㅠ 조심히 천천히 가!", type: "F" },
    ],
  },
  {
    id: 177,
    dimension: "TF",
    question: "나원주 형이 선영 누나 없는 날 이준이까지 데려와 밥 먹이고 챙겨줬다.",
    options: [
      { text: "식사 시간과 게임 시간 규칙만 정하면 공동 육아 효율 좋네.", type: "T" },
      { text: "'이준이 무슨 게임 하는지'가 슬쩍 궁금하다.", type: "NEUTRAL" },
      { text: "원주 형님 진짜 자상하다! 애들도 너무 행복해 보이네~", type: "F" },
    ],
  },
  {
    id: 178,
    dimension: "TF",
    question: "홍석찬 회장이 내년에 회장 넘긴다 하자 다들 계속해달라고 외친다.",
    options: [
      { text: "예약·총무 업무 분담 비율을 조정해서 로드를 줄여줘야 해.", type: "T" },
      { text: "내 이름이 후보로 안 불리길 바라며 조용히 묻어간다.", type: "NEUTRAL" },
      { text: "그동안 애쓰신 걸 다들 아니까 고마워서 계속해달라는 거지~", type: "F" },
    ],
  },
  {
    id: 179,
    dimension: "TF",
    question: "이영미 누나가 '오늘 반찬 5개 만드느라 지쳤어'라고 생색을 냈다.",
    options: [
      { text: "반찬 5종이면 조리 공정이 5번 반복되니까 시간 5배 들지.", type: "T" },
      { text: "그래서 오늘 저녁 반찬 메뉴 5가지가 뭔지 물어본다.", type: "NEUTRAL" },
      { text: "땡미 언니 진짜 최고다! 금손이네, 저녁 엄청 맛있겠다!", type: "F" },
    ],
  },
  {
    id: 180,
    dimension: "TF",
    question: "전정제가 집 앞에서 접촉사고 날 뻔했다며 블랙박스 영상을 올렸다.",
    options: [
      { text: "방향지시등 미점등에 실선 변경이면 과실 100:0이야.", type: "T" },
      { text: "영상 끝까지 보고 '별의별 차 다 있네' 혼잣말한다.", type: "NEUTRAL" },
      { text: "큰 사고 안 나서 천만다행이다 ㅠㅠ 심장 철렁했겠네!", type: "F" },
    ],
  },
  {
    id: 181,
    dimension: "TF",
    question: "박경완이 주말에 늦잠 잤다며 일찍 일어난 김미연을 부러워한다.",
    options: [
      { text: "기상 시간은 생체 리듬과 전날 취침 시간에 따라 달라지지.", type: "T" },
      { text: "나도 주말엔 늦잠 자는 편이라 아무 말 안 한다.", type: "NEUTRAL" },
      { text: "평소 애 케어하느라 피곤해서 그랬을 거야. 푹 자서 다행!", type: "F" },
    ],
  },
  {
    id: 182,
    dimension: "TF",
    question: "김창희가 '요즘 살쪄서 다이어트할 거야, 기다려!'라고 선언했다.",
    options: [
      { text: "식단 80%에 근력 운동 20%로 빼야 요요가 안 와.", type: "T" },
      { text: "다이어트 선언 들으면 일단 조용히 웃고 넘긴다.", type: "NEUTRAL" },
      { text: "지금도 충분히 예뻐! 무리해서 굶지 말고 건강하게 지내~", type: "F" },
    ],
  },
  {
    id: 183,
    dimension: "TF",
    question: "마진옥(징가)이 결혼식 다음 날 바로 출근해야 해서 기절할 듯하다고 한다.",
    options: [
      { text: "결혼 직후 월요일 출근이면 반차나 연차 활용을 권장해.", type: "T" },
      { text: "옆에서 던진 '첫 빼고 날밤' 드립에 피식 웃고 지나간다.", type: "NEUTRAL" },
      { text: "결혼식 치르느라 고생 많았어 ㅠㅠ 쉬지도 못해서 어떡해!", type: "F" },
    ],
  },
  {
    id: 184,
    dimension: "TF",
    question: "채희영이 20분 푼 심리테스트 마지막에 결제창이 떴다며 캡처를 올렸다.",
    options: [
      { text: "전형적인 매몰 비용 이용 결제 유도야. 결제하지 마.", type: "T" },
      { text: "'그래도 얼마인데? 990원이면 볼 만하지 않나' 고민한다.", type: "NEUTRAL" },
      { text: "20분이나 진지하게 풀었는데 허무했겠다 ㅠㅠ", type: "F" },
    ],
  },
  {
    id: 185,
    dimension: "TF",
    question: "홍석찬 회장이 단톡방에 '영미야 사랑해~♡'라고 고백했다.",
    options: [
      { text: "단체 공지방에서 개인 애정 표현은 가독성을 떨어뜨리지.", type: "T" },
      { text: "웃겨서 조용히 읽씹하고 다음 화제를 기다린다.", type: "NEUTRAL" },
      { text: "보기만 해도 달달하고 좋구만~ 스윗하신 게 최고지!", type: "F" },
    ],
  },
  {
    id: 186,
    dimension: "TF",
    question: "박현석이 창희의 엽사를 단톡방에 올렸다가 몰매를 맞았다.",
    options: [
      { text: "광각 렌즈로 아래에서 위로 찍으면 왜곡이 심할 수밖에 없어.", type: "T" },
      { text: "저장 안 하고 눈으로만 보고 웃어넘긴다.", type: "NEUTRAL" },
      { text: "장난이라도 본인 속상할 수 있으니 잘 나온 사진으로 올려!", type: "F" },
    ],
  },
  {
    id: 187,
    dimension: "TF",
    question: "개준민이 술 먹고 전화 10통 안 받아 와이프 눈치 보인다고 한다.",
    options: [
      { text: "술자리 중간에 위치 공유를 해두는 게 분쟁 예방책이야.", type: "T" },
      { text: "술 마시면 다들 한 번씩 겪는 일이라 속으로 공감만 한다.", type: "NEUTRAL" },
      { text: "밤새 얼마나 걱정하고 화났을까 ㅠㅠ 오늘은 일찍 들어가!", type: "F" },
    ],
  },
  {
    id: 188,
    dimension: "TF",
    question: "율이 400개, 이준이 405개 줄넘기 성공 기록이 단톡방에 올라왔다.",
    options: [
      { text: "초1 400개 이상이면 상위 5% 이내의 우수한 심폐지구력이야.", type: "T" },
      { text: "요즘 애들 체력이 좋긴 좋네~ 하며 대충 넘긴다.", type: "NEUTRAL" },
      { text: "끝까지 포기 안 하고 해낸 게 너무 대견하고 감동이야!", type: "F" },
    ],
  },
  {
    id: 189,
    dimension: "TF",
    question: "정제가 빙판길 조심하라더니 누나 또 꽈당한다며 놀린다.",
    options: [
      { text: "블랙아이스 구간에선 보폭을 20% 줄이고 주머니에서 손 빼야 해.", type: "T" },
      { text: "티키타카 구경하며 '오들오들' 이모티콘만 보낸다.", type: "NEUTRAL" },
      { text: "말은 저래도 다칠까 봐 제일 먼저 챙겨주는 거네~ 따뜻해!", type: "F" },
    ],
  },
  {
    id: 190,
    dimension: "TF",
    question: "김미연이 추천한 청소 도구를 채희영이 '저거 사기임' 하고 잘랐다.",
    options: [
      { text: "SNS 광고 제품은 실제 리뷰 평점과 반품률부터 확인해 봐.", type: "T" },
      { text: "가격이 얼마인지 링크만 슬쩍 눌러보고 나온다.", type: "NEUTRAL" },
      { text: "고생 덜어주려고 찾아본 미연이 마음이 너무 예쁘잖아~", type: "F" },
    ],
  },
  {
    id: 191,
    dimension: "TF",
    question: "나원주 형이 인형뽑기 만 원 써서 뽑았는데 오천 원 더 날렸다고 아쉬워한다.",
    options: [
      { text: "확률형 기계는 집게 장력 주기 때문에 손절 타이밍이 중요해.", type: "T" },
      { text: "뽑은 인형 사진이나 보여달라고 한다.", type: "NEUTRAL" },
      { text: "만 원에 큰 거 건졌으면 대박이지! 재밌었으면 본전 뽑은 거야~", type: "F" },
    ],
  },
  {
    id: 192,
    dimension: "TF",
    question: "전정제가 어머님 골프 스윙 영상을 올리며 아직 말 잘 들어야겠다고 했다.",
    options: [
      { text: "백스윙 궤도랑 체중 이동이 좋아서 비거리 꽤 나오시겠네.", type: "T" },
      { text: "영상 3초 보고 '잘 치시네' 하고 닫는다.", type: "NEUTRAL" },
      { text: "어머님 아직도 너무 정정하시고 멋지시다! 효도 많이 해!", type: "F" },
    ],
  },
  {
    id: 193,
    dimension: "TF",
    question: "김창희가 연휴 귀경길에 휴게소 나가는 것도 줄 선다고 호소했다.",
    options: [
      { text: "병목 현상 때문이니 실시간 교통정보 보고 우회로 타야 해.", type: "T" },
      { text: "연휴 귀경길엔 원래 그런 거지~ 하고 창밖만 본다.", type: "NEUTRAL" },
      { text: "운전하는 사람도 기다리는 사람도 진 다 빠지겠다 ㅠㅠ", type: "F" },
    ],
  },
  {
    id: 194,
    dimension: "TF",
    question: "박경완이 인기 아기 이름 순위에 율이가 65위라며 신기해한다.",
    options: [
      { text: "외자 이름은 발음이 간결해서 최근 통계에서 선호도가 높아.", type: "T" },
      { text: "1위 이름이 뭔지 순위표만 슬쩍 훑어본다.", type: "NEUTRAL" },
      { text: "우리 율이 이름이 예뻐서 다들 좋아하나 봐~", type: "F" },
    ],
  },
  {
    id: 195,
    dimension: "TF",
    question: "홍석찬 회장이 영미 누나 감기 때문에 회식에 혼자 가야 한다고 아쉬워한다.",
    options: [
      { text: "초기 감기엔 비타민C랑 충분한 수면이 최선이야.", type: "T" },
      { text: "오늘 회식 장소가 어디인지 먼저 확인한다.", type: "NEUTRAL" },
      { text: "땡미 언니 아파서 어떡해 ㅠㅠ 죽 사다 주고 간호 잘해줘!", type: "F" },
    ],
  },
  {
    id: 196,
    dimension: "TF",
    question: "채희영 차 머플러 껍데기가 떨어지자 원주 형이 '팬티 벗겨졌다'고 놀렸다.",
    options: [
      { text: "하부 부식으로 방열판 용접이 떨어진 거네. 정비소 가봐.", type: "T" },
      { text: "차 연식이 꽤 됐나 보네~ 하며 사진만 확대해 본다.", type: "NEUTRAL" },
      { text: "원주 형 비유 미쳤네! 큰 사고 안 나서 다행이야~", type: "F" },
    ],
  },
  {
    id: 197,
    dimension: "TF",
    question: "문선영 누나가 없는 집에 남자들이 모여 술 마신다고 애들 걱정을 한다.",
    options: [
      { text: "보호자 중 최소 1명은 금주해야 돌발 상황에 대처하지.", type: "T" },
      { text: "다 큰 어른들이 알아서 하겠지 뭐~ 하고 신경 끈다.", type: "NEUTRAL" },
      { text: "모처럼 자유시간인데 마음 놓이게 애들 잘 챙겨줘야지!", type: "F" },
    ],
  },
  {
    id: 198,
    dimension: "TF",
    question: "정제가 빕스 다녀왔다고 올리니 영미 누나가 거기가 뭐 하는 곳이냐며 투덜댔다.",
    options: [
      { text: "스테이크랑 샐러드바 제공하는 패밀리 레스토랑 브랜드지.", type: "T" },
      { text: "누나가 진짜 몰라서 묻는 건지 장난인지 헷갈린다.", type: "NEUTRAL" },
      { text: "자기만 맛있는 거 먹고 올려서 샘났구나~ 다음에 같이 가자!", type: "F" },
    ],
  },
  {
    id: 199,
    dimension: "TF",
    question: "김미연이 율이 울리는 게 세상에서 제일 재밌다며 장난을 쳤다.",
    options: [
      { text: "감정 조절 발달 단계에선 과도한 놀림을 자제해야 해.", type: "T" },
      { text: "율이 우는 사진 올라올 때까지 조용히 기다린다.", type: "NEUTRAL" },
      { text: "얼마나 귀여우면 자꾸 놀리겠어~ 사랑스러워서 그렇지!", type: "F" },
    ],
  },
  {
    id: 200,
    dimension: "TF",
    question: "박현석이 창희 기분 전환 겸 평일에 갑자기 고성 바다 왔다고 올렸다.",
    options: [
      { text: "평일 비수기 여행을 가면 숙박비랑 교통비 효율이 좋지.", type: "T" },
      { text: "평일이라 부럽긴 한데 바빠서 '좋겠다~'만 남긴다.", type: "NEUTRAL" },
      { text: "바로 같이 떠나주는 현석씨 최고다! 둘이 너무 보기 좋아~", type: "F" },
    ],
  },
  {
    id: 201,
    dimension: "TF",
    question: "정제가 2천 원대 편의점 와인을 샀다 하자 창희가 숙취를 걱정했다.",
    options: [
      { text: "주종 섞으면 알코올 흡수 빨라져서 숙취 심해져.", type: "T" },
      { text: "2천 원대 와인이 어떤 맛인지 편의점 이름을 물어본다.", type: "NEUTRAL" },
      { text: "창희 언니가 진짜 친누나처럼 걱정해 주네~ 감동!", type: "F" },
    ],
  },
  {
    id: 202,
    dimension: "TF",
    question: "박경완이 밤 주우러 가면서 피곤한 정제는 그냥 자라고 배려해 줬다.",
    options: [
      { text: "밤송이 가시 조심하려면 니트릴 장갑과 집게가 필수야.", type: "T" },
      { text: "나도 아침 잠 많아서 정제처럼 누워있을 듯.", type: "NEUTRAL" },
      { text: "남편 피곤할까 봐 배려해 주는 경완이 마음이 너무 예쁘다!", type: "F" },
    ],
  },
  {
    id: 203,
    dimension: "TF",
    question: "나원주 형이 회식 후 새벽에 선영 누나가 찾으러 왔다고 멋쩍어한다.",
    options: [
      { text: "음주량 한계치 정하고 2차 전에 귀가 동선을 공유해야 해.", type: "T" },
      { text: "일단 조용히 해장국이나 하나 시켜 먹으라고 한다.", type: "NEUTRAL" },
      { text: "그래도 무사히 찾아서 다행이야! 오늘 싹싹 빌어~", type: "F" },
    ],
  },
  {
    id: 204,
    dimension: "TF",
    question: "율이가 친구한테 물려받은 옷이 잘 어울린다며 김미연이 뿌듯해한다.",
    options: [
      { text: "아동복은 착용 기간이 짧아서 물려 입으면 피복비 절감돼.", type: "T" },
      { text: "사진 보고 '잘 어울리네' 하고 다른 방으로 넘어간다.", type: "NEUTRAL" },
      { text: "형아 옷 입으니 더 듬직하네! 물려 입는 정이 너무 좋다~", type: "F" },
    ],
  },
  {
    id: 205,
    dimension: "TF",
    question: "회장이 2차 계산할 때 개인이 준 팁을 총무가 따로 이체해 주라고 했다.",
    options: [
      { text: "합의 없는 개인 재량 팁은 원칙상 개인 부담이 맞지.", type: "T" },
      { text: "총무님이 알아서 정산해 주시겠거니 하고 지켜본다.", type: "NEUTRAL" },
      { text: "분위기 좋게 다 같이 즐기다 낸 건데 쿨하게 정산해 주시겠지~", type: "F" },
    ],
  },
  {
    id: 206,
    dimension: "TF",
    question: "징가가 남편은 일 년에 한 번 올 때만 내고 본인 회비만 내겠다고 했다.",
    options: [
      { text: "참석 빈도에 비례해 회비를 차등 납부하는 게 합리적이야.", type: "T" },
      { text: "다수결로 정해지는 대로 따르기로 하고 침묵한다.", type: "NEUTRAL" },
      { text: "언제든 편하게 와서 같이 즐겁게 놀았으면 좋겠어! 환영이야~", type: "F" },
    ],
  },
  {
    id: 207,
    dimension: "TF",
    question: "채희영이 바쁜데 박현석이 자꾸 전화해서 귀찮다고 투덜댔다.",
    options: [
      { text: "용건 없는 반복 통화는 집중도를 떨어뜨리니 문자로 하라고 해.", type: "T" },
      { text: "'그래도 받아는 주지 그랬어 ㅋㅋ' 하며 넘긴다.", type: "NEUTRAL" },
      { text: "보고 싶고 좋아해서 전화하는 거잖아~ 츤데레 브로맨스네!", type: "F" },
    ],
  },
  {
    id: 208,
    dimension: "TF",
    question: "이영미 누나가 코스트코 주차장 자리 없는데 석찬이가 먼저 가버렸다고 한다.",
    options: [
      { text: "오픈 시간 직후가 아니면 대기 시간이 기하급수적으로 늘어나.", type: "T" },
      { text: "주말 코스트코 주차는 원래 전쟁이라 고개만 끄덕인다.", type: "NEUTRAL" },
      { text: "그래도 같이 가기로 했으면 기다려주지 삐질 만하네 ㅠㅠ", type: "F" },
    ],
  },
  {
    id: 209,
    dimension: "TF",
    question: "담배꽁초 화재 사진 올린 정제에게 석찬이 형이 '너가 버렸지' 놀렸다.",
    options: [
      { text: "사건 시각에 다른 위치에 있었으니 알리바이가 성립해.", type: "T" },
      { text: "받아치기 귀찮아서 '제가요?' 한 마디만 남긴다.", type: "NEUTRAL" },
      { text: "회장님 농담도 잘하시네! 정제가 억울하겠어~", type: "F" },
    ],
  },
  {
    id: 210,
    dimension: "TF",
    question: "율이 모기 물린 데 창희 언니가 버물리를 챙겨줘서 박경완이 고마워했다.",
    options: [
      { text: "산속 캠핑장은 디트(DEET) 성분 기피제를 미리 뿌려야 해.", type: "T" },
      { text: "나도 다음 캠핑엔 버물리 챙겨가야겠다고 메모한다.", type: "NEUTRAL" },
      { text: "세심하게 약까지 챙겨주시고 최고야! 안 가려워서 다행이다~", type: "F" },
    ],
  },
  {
    id: 211,
    dimension: "TF",
    question: "김미연이 어머니 납골당 앞 카페를 보며 멤버들과 갔던 옛 추억을 떠올렸다.",
    options: [
      { text: "진입로 인근이라 접근성이 좋아 가족 방문객이 많지.", type: "T" },
      { text: "조용히 사진을 바라보며 옛날 생각을 잠깐 하고 넘긴다.", type: "NEUTRAL" },
      { text: "함께했던 따뜻한 추억까지 떠올라서 뭉클하겠다 ㅠㅠ", type: "F" },
    ],
  },
  {
    id: 212,
    dimension: "TF",
    question: "박현석이 창희가 쭈꾸미 5마리 든 소라를 잡았다며 자랑했다.",
    options: [
      { text: "산란기에 빈 소라 껍데기에 숨는 습성을 잘 노렸네.", type: "T" },
      { text: "'오늘 저녁 안주 쭈꾸미 숙회네~' 먹는 생각부터 한다.", type: "NEUTRAL" },
      { text: "부부가 손발 맞춰 해루질하는 모습이 너무 알콩달콩하다!", type: "F" },
    ],
  },
  {
    id: 213,
    dimension: "TF",
    question: "김창희가 집단소송 비용 0원, 성공보수 30%라는 정보를 공유해 줬다.",
    options: [
      { text: "수임 계약서 약관과 패소 시 소송비용 부담 조항을 따져봐야 해.", type: "T" },
      { text: "남들 신청하는 추이만 지켜보고 따라갈지 결정한다.", type: "NEUTRAL" },
      { text: "멤버들 피해 보상받으라고 좋은 정보 공유해 줘서 고맙네!", type: "F" },
    ],
  },
  {
    id: 214,
    dimension: "TF",
    question: "정제가 경완이 끓인 들통 뼈해장국을 자랑하자 영미 누나가 칭찬했다.",
    options: [
      { text: "등뼈 6근이면 외식비 절감 효과가 엄청나네.", type: "T" },
      { text: "'한 그릇만 포장해 달라'고 슬쩍 드립만 쳐본다.", type: "NEUTRAL" },
      { text: "더운 날 끓이느라 고생 많았겠다! 정제 복 받았네~", type: "F" },
    ],
  },
  {
    id: 215,
    dimension: "TF",
    question: "나원주 형이 선영 누나가 회사 직원들 간식 싸줬다며 자랑한다.",
    options: [
      { text: "직장 내 대인관계 관리 측면에서 효과적인 내조네.", type: "T" },
      { text: "간식 종류가 뭔지 슬쩍 물어본다.", type: "NEUTRAL" },
      { text: "마음씨가 너무 곱다! 어깨 으쓱해서 기분 최고였겠네~", type: "F" },
    ],
  },
  {
    id: 216,
    dimension: "TF",
    question: "회장이 미투표자는 결과에 따르는 것으로 하고 진행하겠다고 공지했다.",
    options: [
      { text: "의사결정 지연을 막으려면 기한 내 기권 처리가 합리적이야.", type: "T" },
      { text: "'나는 투표했나?' 확인하고 조용히 날짜만 적는다.", type: "NEUTRAL" },
      { text: "바빠서 깜빡했을 수도 있는데 개인 톡으로 한 번 물어봐 주지~", type: "F" },
    ],
  },
  {
    id: 217,
    dimension: "TF",
    question: "김미연이 이준이가 2등 했는데 1등만 트로피 줘서 못 탔다고 아쉬워한다.",
    options: [
      { text: "전체 중 2위면 입상권이고 기록 자체도 훌륭한 결과야.", type: "T" },
      { text: "요즘 대회는 상장이라도 주지 않나? 갸우뚱한다.", type: "NEUTRAL" },
      { text: "얼마 차이도 안 났을 텐데 엄청 아쉬웠겠다 ㅠㅠ 잘했어!", type: "F" },
    ],
  },
  {
    id: 218,
    dimension: "TF",
    question: "박경완이 물놀이장 40분 운영, 20분 휴식이라 땡볕에 덥다고 투덜댔다.",
    options: [
      { text: "수질 정화 및 안전 규정 때문에 타임테이블이 고정돼 있어.", type: "T" },
      { text: "그늘막 텐트 안 챙겨갔으면 덥긴 하겠네~ 하고 넘긴다.", type: "NEUTRAL" },
      { text: "기다리느라 땀 뻘뻘 흘리겠네 ㅠㅠ 시원한 커피 먹고 힘내!", type: "F" },
    ],
  },
  {
    id: 219,
    dimension: "TF",
    question: "채희영이 아는 거래처 사장님이 사고로 돌아가셨다며 뉴스를 공유했다.",
    options: [
      { text: "안전 관리 수칙 미준수로 인한 중대재해처벌법 대상인지 확인해 봐야겠네.", type: "T" },
      { text: "무거운 이야기라 조용히 기사만 읽고 묵념한다.", type: "NEUTRAL" },
      { text: "한순간에 그런 일이 생겨서 어떡해 ㅠㅠ 유가족분들 마음이...", type: "F" },
    ],
  },
  {
    id: 220,
    dimension: "TF",
    question: "이영미 누나가 일 때문에 모임에 9시나 도착할 듯하다고 미안해했다.",
    options: [
      { text: "1차 끝났을 시간이니 2차 장소 주소랑 메뉴를 미리 공유하자.", type: "T" },
      { text: "알겠다고만 짧게 답하고 1차에 집중한다.", type: "NEUTRAL" },
      { text: "일하느라 고생인데 미안해하긴! 조심히 와, 맛있는 거 남겨둘게!", type: "F" },
    ],
  },
  {
    id: 221,
    dimension: "TF",
    question: "10분만 잔다던 정제가 풀수면 들어갔다고 박경완이 폭로했다.",
    options: [
      { text: "식곤증과 피로 누적으로 인한 자연스러운 수면 현상이야.", type: "T" },
      { text: "다들 집에서 겪는 일상이라 웃고 넘긴다.", type: "NEUTRAL" },
      { text: "얼마나 피곤했으면 바로 기절했을까 ㅠㅠ 푹 자게 둬!", type: "F" },
    ],
  },
  {
    id: 222,
    dimension: "TF",
    question: "김창희가 트레이더스 주차장 만차라 두 바퀴 돌고 헛걸음했다고 지쳐한다.",
    options: [
      { text: "피크 타임엔 주변 공영주차장을 쓰거나 평일 저녁에 가야 해.", type: "T" },
      { text: "그럼 오늘 저녁은 배달 시켜 먹겠네~ 하고 넘긴다.", type: "NEUTRAL" },
      { text: "가뜩이나 피곤한데 헛걸음해서 허무하고 짜증 났겠다 ㅠㅠ", type: "F" },
    ],
  },
  {
    id: 223,
    dimension: "TF",
    question: "나원주 형이 회식 후 준서가 마중 나와 같이 걸어간다고 자랑한다.",
    options: [
      { text: "초등 고학년이면 밤길 동행이 가능할 만큼 많이 컸네.", type: "T" },
      { text: "원주 형 오늘 술 꽤나 마셨나 보네 ㅋㅋ", type: "NEUTRAL" },
      { text: "아빠 걱정돼서 마중까지 나오고 진짜 효자다! 기분 최고겠네~", type: "F" },
    ],
  },
  {
    id: 224,
    dimension: "TF",
    question: "홍석찬 회장이 생일에 신분증 검사받아서 기분 좋았다고 한다.",
    options: [
      { text: "영업정지 피하려고 전 테이블 신분증을 확인하는 매뉴얼 때문이야.", type: "T" },
      { text: "'그래도 생일이신데 좋으시죠 뭐' 무난하게 맞장구친다.", type: "NEUTRAL" },
      { text: "관리를 잘하셔서 20대처럼 젊어 보이니까 검사한 거지!", type: "F" },
    ],
  },
  {
    id: 225,
    dimension: "TF",
    question: "아이들 셋이 모여 하루 종일 게임만 하고 숙제를 안 했다고 선영 누나가 한숨 쉰다.",
    options: [
      { text: "주중에 학습량을 채웠다면 주말 하루쯤은 허용해도 돼.", type: "T" },
      { text: "애들 다 모이면 원래 그런 거지~ 하고 넘긴다.", type: "NEUTRAL" },
      { text: "오랜만에 만나서 신나서 그랬을 거야~ 웃음소리가 좋네!", type: "F" },
    ],
  },
  // ================= [4] J / P (판단 / 인식) 75문항 =================
  {
    id: 226,
    dimension: "JP",
    question: "전정제가 '이 P들아 캠핑장 좀 정하자!'라고 외치고 있다. 캠핑 떠날 때 나는?",
    options: [
      { text: "전기 소비전력부터 우천 백업 카페까지 미리 다 정리한다.", type: "J" },
      { text: "날짜랑 장소만 대충 정하고 나머지는 멤버들 뜻에 맞춘다.", type: "NEUTRAL" },
      { text: "날씨 좋네! 당일 아침에 필 받아서 급출발한다.", type: "P" },
    ],
  },
  {
    id: 227,
    dimension: "JP",
    question: "연말 모임 식당을 잡아야 하는데 18명 단체 예약이 전부 꽉 찼다.",
    options: [
      { text: "단골집 사장님께 미리 전화해서 없는 메뉴까지 세팅해 둔다.", type: "J" },
      { text: "예약 가능한 곳 몇 군데 찾아서 단톡방 투표에 부친다.", type: "NEUTRAL" },
      { text: "일단 5시에 만나서 문 열린 곳 들어가고 없으면 2차부터 간다.", type: "P" },
    ],
  },
  {
    id: 228,
    dimension: "JP",
    question: "여행이 끝나고 총무가 1원 단위까지 맞춘 정산 내역과 계좌번호를 올렸다.",
    options: [
      { text: "카톡 뜨자마자 1분 컷으로 정확히 송금 완료한다.", type: "J" },
      { text: "알림 확인하고 그날 저녁 집 들어가서 천천히 보낸다.", type: "NEUTRAL" },
      { text: "'오키~' 해놓고 까먹었다가 독촉 뜰 때 부랴부랴 보낸다.", type: "P" },
    ],
  },
  {
    id: 229,
    dimension: "JP",
    question: "원주 여행 전날, 반계리 은행나무와 출렁다리 순서를 정하는 중이다.",
    options: [
      { text: "지도 캡처해서 시간대별 이동 동선을 완벽히 확정 짓는다.", type: "J" },
      { text: "대충 오전·오후 코스만 나누고 상황 봐서 움직인다.", type: "NEUTRAL" },
      { text: "아침에 출발해서 차 막히는 거 보고 갈지 말지 정한다.", type: "P" },
    ],
  },
  {
    id: 230,
    dimension: "JP",
    question: "금요일 밤 급하게 캠핑 합류가 결정되어 짐을 싸야 한다.",
    options: [
      { text: "체크리스트 켜서 수저·쌈장·햇반 개수까지 빠짐없이 챙긴다.", type: "J" },
      { text: "큰 장비만 먼저 챙기고 자잘한 건 마트에서 보충한다.", type: "NEUTRAL" },
      { text: "일단 양주랑 포도만 들고 출발! 부족하면 가서 사면 된다.", type: "P" },
    ],
  },
  {
    id: 231,
    dimension: "JP",
    question: "캠핑장 매점에 장작을 안 판다는 청천벽력 같은 소식을 들었다.",
    options: [
      { text: "미리 주변 철물점이나 마트를 검색해 확보했어야 했다며 자책한다.", type: "J" },
      { text: "배달 되나 검색해 보거나 다른 팀에 여분 있나 물어본다.", type: "NEUTRAL" },
      { text: "돌아다니며 폐지 박스 주워다 불 피우며 '이게 낭만이지 ㅋㅋ' 한다.", type: "P" },
    ],
  },
  {
    id: 232,
    dimension: "JP",
    question: "강화도 모임 일주일 전, 회장이 점심 메뉴를 미리 정해달라고 한다.",
    options: [
      { text: "가족과 바로 상의해서 10분 만에 정확한 메뉴를 댓글로 단다.", type: "J" },
      { text: "다른 집들 댓글 몇 개 올라오는 거 보고 비슷하게 고른다.", type: "NEUTRAL" },
      { text: "일주일 뒤 메뉴를 어떻게 정해? 마감 독촉 때까지 미룬다.", type: "P" },
    ],
  },
  {
    id: 233,
    dimension: "JP",
    question: "캠핑 철수 후 비가 내리기 시작했다. 젖은 텐트를 말려야 한다.",
    options: [
      { text: "일기예보 보고 비 오기 전에 이미 철수 완료! 집에서 쉰다.", type: "J" },
      { text: "집 베란다나 옥상에 널어두고 선풍기 틀어서 적당히 말린다.", type: "NEUTRAL" },
      { text: "일단 대충 구겨 넣고 다음 주말 날씨 좋은 날 다시 가서 말린다.", type: "P" },
    ],
  },
  {
    id: 234,
    dimension: "JP",
    question: "5월 연휴 캠핑장 예약을 잡아야 하는데 사이트가 1~9번까지 남았다.",
    options: [
      { text: "데크 사이즈·주차 위치·바람 방향 따져서 연석으로 칼예약한다.", type: "J" },
      { text: "화장실이랑 개수대 너무 멀지만 않은 적당한 자리로 고른다.", type: "NEUTRAL" },
      { text: "일단 아무 데나 잡고 '데크 좀 넘어가도 되겠지 뭐~' 한다.", type: "P" },
    ],
  },
  {
    id: 235,
    dimension: "JP",
    question: "내일 출근해야 하는데 오늘 밤 술자리가 너무 재밌어 자정을 넘겼다.",
    options: [
      { text: "내일 기상 시간과 컨디션 계산해서 정해둔 시간에 칼퇴장한다.", type: "J" },
      { text: "분위기 보고 딱 한 잔만 더 마신 뒤 눈치껏 일어난다.", type: "NEUTRAL" },
      { text: "'내일은 내일의 내가 알아서 하겠지~' 한 잔 더 따른다.", type: "P" },
    ],
  },
  {
    id: 236,
    dimension: "JP",
    question: "회장이 여행 일정을 분 단위로 짜서 단톡방에 공지했다.",
    options: [
      { text: "동선이랑 역할 분담까지 딱 떨어지니 마음이 너무 편하다.", type: "J" },
      { text: "식사 시간이랑 숙소만 맞추고 중간 일정은 적당히 따라간다.", type: "NEUTRAL" },
      { text: "여행은 발길 닿는 대로지! 예쁜 카페 보이면 일정이고 뭐고 멈춘다.", type: "P" },
    ],
  },
  {
    id: 237,
    dimension: "JP",
    question: "캠핑 저녁 메뉴(갈비, 오리, 양갈비, 꼼장어 등)를 각 집별로 조율한다.",
    options: [
      { text: "안 겹치게 체크리스트 정리하고 소분 용기까지 라벨링해서 챙긴다.", type: "J" },
      { text: "고기 하나랑 국물 하나 정도만 대충 정해서 사 간다.", type: "NEUTRAL" },
      { text: "음식은 다다익선! 마트 가서 맛있어 보이는 건 일단 다 담는다.", type: "P" },
    ],
  },
  {
    id: 238,
    dimension: "JP",
    question: "전시관 관람 후 '10분 무료래' 하고 나갔다가 주차비 3,300원을 냈다.",
    options: [
      { text: "사전 정산기 위치와 무료 회차 시간을 미리 확인하고 움직인다.", type: "J" },
      { text: "잠깐 아쉽긴 하지만 '어쩔 수 없지 뭐' 하고 빠르게 잊는다.", type: "NEUTRAL" },
      { text: "3,300원 냈으면 어때~ 먼저 나가서 시원하게 달리는 게 남는 거지!", type: "P" },
    ],
  },
  {
    id: 239,
    dimension: "JP",
    question: "연휴 첫날 태안으로 출발하려는데 고속도로 정체가 극심할 듯하다.",
    options: [
      { text: "새벽 6시 전 출발해서 휴게소 아침 시간까지 역산해 움직인다.", type: "J" },
      { text: "너무 이르지도 늦지도 않게 7시 반쯤 출발해서 적당히 간다.", type: "NEUTRAL" },
      { text: "알람 끄고 더 자서 늦게 출발, '오늘 안에 도착은 하겠지 ㅋ' 한다.", type: "P" },
    ],
  },
  {
    id: 240,
    dimension: "JP",
    question: "일주일 전에 예약한 캠핑을 갑자기 못 가게 돼서 취소해야 한다.",
    options: [
      { text: "환불 규정표부터 캡처해서 위약금 %와 양도 가능 여부를 따진다.", type: "J" },
      { text: "취소 수수료 얼마나 나오는지 확인하고 아까우면 지인에게 물어본다.", type: "NEUTRAL" },
      { text: "반이라도 환불받았으면 됐지! 다음에 또 좋은 날 가면 된다.", type: "P" },
    ],
  },
  {
    id: 241,
    dimension: "JP",
    question: "캠핑장 후보 링크만 며칠째 올라오고 아무도 결정을 못 내리고 있다.",
    options: [
      { text: "'오늘 저녁 8시까지 다수결로 확정 짓고 예약합시다!' 총대 멘다.", type: "J" },
      { text: "내가 제일 괜찮아 보이는 곳 하나만 툭 던지고 결과를 기다린다.", type: "NEUTRAL" },
      { text: "'다 좋아 보이네~ 가자는 데로 따라갈게요~' 하고 넘긴다.", type: "P" },
    ],
  },
  {
    id: 242,
    dimension: "JP",
    question: "2차 맥주집에서 연말이라 메뉴를 7시 30분까지 선주문해 달라고 한다.",
    options: [
      { text: "인원수 대비 안주 개수 계산해서 마감 시간 전에 정확히 전송한다.", type: "J" },
      { text: "모두 무난하게 먹는 치킨이랑 감자튀김 정도만 미리 시켜둔다.", type: "NEUTRAL" },
      { text: "일단 기본 안주만 대충 시켜놓고 가서 분위기 보고 추가한다.", type: "P" },
    ],
  },
  {
    id: 243,
    dimension: "JP",
    question: "새 차를 출고하고 첫 장거리 운전을 나설 때 나의 스타일은?",
    options: [
      { text: "초보딱지 붙이고 절대 긁지 않겠다는 의지로 정속 방어운전한다.", type: "J" },
      { text: "처음 10분만 조심하고 익숙해지면 평소 속도로 편하게 간다.", type: "NEUTRAL" },
      { text: "새 차 길들이기는 고속도로지! 음악 크게 틀고 시원하게 밟는다.", type: "P" },
    ],
  },
  {
    id: 244,
    dimension: "JP",
    question: "휴가철 2박 3일 홍천 여행을 준비할 때 나의 계획 수준은?",
    options: [
      { text: "숙소, 날짜, 일요일 물놀이장, 월요일 계곡까지 픽스해야 안심된다.", type: "J" },
      { text: "숙소랑 가고 싶은 맛집 2곳 정도만 메모해 두고 출발한다.", type: "NEUTRAL" },
      { text: "숙소만 잡아두면 끝! 그날 날씨랑 컨디션 보고 즉흥으로 정한다.", type: "P" },
    ],
  },
  {
    id: 245,
    dimension: "JP",
    question: "할로윈 캠핑용 5,900원짜리 유령 조명을 해외직구로 사 가자는 링크가 떴다.",
    options: [
      { text: "배송 기간(7~10일) 역산해서 캠핑 전 도착 여부 확인 후 바로 결제한다.", type: "J" },
      { text: "장바구니에 담아뒀다가 저녁에 리뷰 보고 살지 말지 결정한다.", type: "NEUTRAL" },
      { text: "구경만 하다 까먹어서 결국 당일 다이소 들러서 대충 산다.", type: "P" },
    ],
  },
  {
    id: 246,
    dimension: "JP",
    question: "내일 식당 예약 때문에 집집마다 메뉴를 미리 정해달라고 공지가 떴다.",
    options: [
      { text: "메뉴판 보자마자 가족 취향 확인해서 정확히 댓글로 남긴다.", type: "J" },
      { text: "일단 대표 메뉴로 적어두고 가서 바뀌면 현장에서 추가한다.", type: "NEUTRAL" },
      { text: "'난 거기 가서 고름' 하거나 남들 시키는 거 따라 시킨다.", type: "P" },
    ],
  },
  {
    id: 247,
    dimension: "JP",
    question: "주말 태안 해루질을 가기 전 '물때표(간조 시간)'를 확인하는 태도는?",
    options: [
      { text: "앱 켜서 간조 2시간 전 진입, 만조 1시간 전 철수 알람을 맞춘다.", type: "J" },
      { text: "물 가장 많이 빠지는 시간대만 대충 한 번 보고 출발한다.", type: "NEUTRAL" },
      { text: "전문가 멤버 따라가면 알아서 해주겠지! 물 빠지면 들어간다.", type: "P" },
    ],
  },
  {
    id: 248,
    dimension: "JP",
    question: "아내와 야식 먹기로 약속해 놓고 남편이 먼저 김치찌개를 사 먹고 왔다.",
    options: [
      { text: "약속한 메뉴와 시간이 깨지면 계획이 틀어져서 허무하고 짜증 난다.", type: "J" },
      { text: "살짝 아쉽긴 해도 이미 먹은 거 어쩔 수 없지 하고 넘어간다.", type: "NEUTRAL" },
      { text: "배고플 때 보이면 일단 먹는 거지! 야식은 2차로 또 먹으면 된다.", type: "P" },
    ],
  },
  {
    id: 249,
    dimension: "JP",
    question: "개인정보 유출 사고로 '통관고유부호 재발급 및 비번 변경' 공지가 떴다.",
    options: [
      { text: "보이자마자 관세청 접속해서 재발급하고 주요 사이트 비번 싹 바꾼다.", type: "J" },
      { text: "일단 중요한 은행·카드 비번만 바꾸고 나머지는 천천히 한다.", type: "NEUTRAL" },
      { text: "'귀찮네... 나중에 해야지' 하고 미루다가 반년 뒤에 생각난다.", type: "P" },
    ],
  },
  {
    id: 250,
    dimension: "JP",
    question: "몇 달 뒤 황금연휴 캠핑장 데크를 벌써 예약해 뒀다는 멤버가 있다.",
    options: [
      { text: "역시 선점하는 자가 승자! 나도 달력에 박아두고 숙소부터 찜한다.", type: "J" },
      { text: "대단하네~ 하며 일정 맞으면 그때 가서 합류할 생각이다.", type: "NEUTRAL" },
      { text: "몇 달 뒤 일을 벌써 어떻게 정해? 그때 가서 상황 보고 정한다.", type: "P" },
    ],
  },
  {
    id: 251,
    dimension: "JP",
    question: "태안 여행 복귀 길! 왕꽈배기, 휴게소 소세지 5끼 등 동선 의견이 갈린다.",
    options: [
      { text: "내비 경유지로 이탈 5분 이내 식당과 정체 구간을 미리 계산해 움직인다.", type: "J" },
      { text: "적당히 배고파질 때쯤 나오는 휴게소 한 군데만 들러서 해결한다.", type: "NEUTRAL" },
      { text: "일단 타보고 졸리면 자고, 배고프면 눈앞의 휴게소마다 들어가 먹는다.", type: "P" },
    ],
  },
  {
    id: 252,
    dimension: "JP",
    question: "아이가 쓰던 장난감과 옷을 정리해서 나눔하거나 당근에 올리기로 했다.",
    options: [
      { text: "품목별 분류 후 사진 찍어 시세 검색해 깔끔하게 일괄 업로드한다.", type: "J" },
      { text: "비싸고 상태 좋은 것만 골라 올리고 나머지는 지인에게 넘긴다.", type: "NEUTRAL" },
      { text: "박스에 다 때려 넣고 베란다 구석에 뒀다가 이사 갈 때쯤 처리한다.", type: "P" },
    ],
  },
  {
    id: 253,
    dimension: "JP",
    question: "제주도 2박 3일 여행을 준비할 때 나의 예약 완료 시점은?",
    options: [
      { text: "출발 한 달 전엔 항공·숙소·렌터카·식당까지 90% 이상 끝내둔다.", type: "J" },
      { text: "항공이랑 숙소만 미리 잡고 식당은 현지에서 검색해 간다.", type: "NEUTRAL" },
      { text: "비행기표만 끊으면 끝! 숙소도 당일 특가로 잡는 게 묘미다.", type: "P" },
    ],
  },
  {
    id: 254,
    dimension: "JP",
    question: "회장이 '투표 종료 전 알림'을 보냈는데 아직 투표를 안 한 상태라면?",
    options: [
      { text: "가족에게 바로 물어봐서 5분 안에 투표하고 댓글로 보고한다.", type: "J" },
      { text: "일정 체크해 보고 당일 저녁쯤 잊지 않고 투표 누른다.", type: "NEUTRAL" },
      { text: "마감 1분 전에 부랴부랴 누르거나 다수결 결과에 순응한다.", type: "P" },
    ],
  },
  {
    id: 255,
    dimension: "JP",
    question: "캠핑 철수하는 날 아침, 체크아웃 시간이 11시일 때 나의 움직임은?",
    options: [
      { text: "8시 기상 후 9시 반부터 정리 시작해 10시 50분에 시동 건다.", type: "J" },
      { text: "10시쯤부터 슬슬 텐트 걷고 짐 챙겨서 정각에 맞춰 나온다.", type: "NEUTRAL" },
      { text: "10시 반까지 커피 마시다 11시 다 돼서 트렁크에 쑤셔 넣는다.", type: "P" },
    ],
  },
  {
    id: 256,
    dimension: "JP",
    question: "회사나 일상에서 점심 메뉴를 고르는 나의 스타일은?",
    options: [
      { text: "오전 11시쯤 메뉴를 미리 정해두고 웨이팅 피해 일찍 출발한다.", type: "J" },
      { text: "같이 먹는 사람들이 가자는 곳 있으면 무난하게 따라간다.", type: "NEUTRAL" },
      { text: "12시 땡 치고 밖으로 걸어 나가며 그날 필 꽂히는 집에 들어간다.", type: "P" },
    ],
  },
  {
    id: 257,
    dimension: "JP",
    question: "한 멤버가 '2, 4째 토요일은 학원 특강 때문에 모임 어렵다'고 미리 알렸다.",
    options: [
      { text: "달력에 불가 날짜를 표시해 두고 다음 모임을 1, 3째 주로 조율한다.", type: "J" },
      { text: "기억해 뒀다가 나중에 모임 잡을 때 한 번쯤 체크해 본다.", type: "NEUTRAL" },
      { text: "그때 가봐야 아는 거지! 일단 날짜 잡히면 되는 사람끼리 모인다.", type: "P" },
    ],
  },
  {
    id: 258,
    dimension: "JP",
    question: "지인이 '오늘 저녁에 족발 먹을래? 일단 와서 먹고 싶으면 사자'고 했다.",
    options: [
      { text: "인원수 파악해서 도착 시간 20분 전에 미리 배달 주문해 둔다.", type: "J" },
      { text: "모일 시간쯤 맞춰서 '지금 시킬까?' 단톡방에 한 번 물어본다.", type: "NEUTRAL" },
      { text: "일단 다 모여서 얼굴 보고 맥주 따면서 그 자리에서 메뉴 고른다.", type: "P" },
    ],
  },
  {
    id: 259,
    dimension: "JP",
    question: "주말에 안면도로 장거리 운전을 떠날 때 나의 준비 태도는?",
    options: [
      { text: "출발 전 주유소·휴게소 위치와 예상 도착 시간을 미리 체크한다.", type: "J" },
      { text: "내비게이션에 목적지 찍고 예상 시간만 가볍게 보고 출발한다.", type: "NEUTRAL" },
      { text: "졸리면 졸음쉼터에서 자고 배고프면 들르며 여유롭게 간다.", type: "P" },
    ],
  },
  {
    id: 260,
    dimension: "JP",
    question: "여행 출발 전, 나의 캐리어(짐) 싸기 타이밍은?",
    options: [
      { text: "최소 하루 이틀 전부터 리스트 보며 세면도구·상비약까지 다 싼다.", type: "J" },
      { text: "출발 전날 밤에 큰 옷가지와 필수품 위주로 챙겨둔다.", type: "NEUTRAL" },
      { text: "출발 30분 전에 '신분증 어디 있지?' 하며 급하게 때려 넣는다.", type: "P" },
    ],
  },
  {
    id: 261,
    dimension: "JP",
    question: "할로윈 캠핑용 아이들 사탕과 뽑기 선물을 준비하기로 했다.",
    options: [
      { text: "2주 전부터 예산·개수 정해 주문하고 전날 개별 포장까지 끝낸다.", type: "J" },
      { text: "며칠 전에 온라인으로 대용량 세트 하나 시켜서 챙겨간다.", type: "NEUTRAL" },
      { text: "캠핑 가는 길 마트에서 대용량 젤리 사서 바구니에 쏟아붓는다.", type: "P" },
    ],
  },
  {
    id: 262,
    dimension: "JP",
    question: "미리 주문한 식당 메뉴 중 하나가 품절(판매 중단)이라고 연락이 왔다.",
    options: [
      { text: "메뉴판 다시 스캔해 대체 메뉴 확정 후 최종 인원표를 업데이트한다.", type: "J" },
      { text: "주문한 당사자에게 톡해서 다른 메뉴 고르라고 전달한다.", type: "NEUTRAL" },
      { text: "'안 되면 아무거나 나오는 대로 먹지 뭐~' 하고 신경 쓰지 않는다.", type: "P" },
    ],
  },
  {
    id: 263,
    dimension: "JP",
    question: "조건이 괜찮아 보이는 회사 채용 공고가 떠서 이직을 고민 중이다.",
    options: [
      { text: "연봉, 출퇴근 시간, 복지, 안정성을 표로 비교 분석해 결정한다.", type: "J" },
      { text: "주변 지인들에게 평판 좀 물어보며 천천히 고민해 본다.", type: "NEUTRAL" },
      { text: "일단 이력서 넣어보고 면접 가서 분위기 괜찮으면 그때 생각한다.", type: "P" },
    ],
  },
  {
    id: 264,
    dimension: "JP",
    question: "스타벅스에서 한정판 리유저블컵 증정 행사를 연다고 한다.",
    options: [
      { text: "시작 10분 전 장바구니 담아두고 정각에 결제 버튼 누른다.", type: "J" },
      { text: "근처 갈 일 있으면 한 번 들러보고 대기 줄 길면 포기한다.", type: "NEUTRAL" },
      { text: "지나가다 보이면 사고 품절이면 어쩔 수 없지 쿨하게 넘긴다.", type: "P" },
    ],
  },
  {
    id: 265,
    dimension: "JP",
    question: "매년 돌아오는 친정·시댁 김장 같은 집안 행사를 대하는 태도는?",
    options: [
      { text: "날짜, 절임배추 수량, 재료 주문까지 한 달 전부터 캘린더로 관리한다.", type: "J" },
      { text: "일정 확정되면 그 주 스케줄만 비워두고 필요한 것만 돕는다.", type: "NEUTRAL" },
      { text: "부르시면 주말에 몸만 가서 돕고 수육에 막걸리 얻어먹고 온다.", type: "P" },
    ],
  },
  {
    id: 266,
    dimension: "JP",
    question: "숏츠나 릴스를 보다가 마음에 드는 맛집이나 여행지를 발견했다.",
    options: [
      { text: "지도 앱 '가고 싶은 곳' 폴더에 지역별로 깔끔하게 저장해 둔다.", type: "J" },
      { text: "일단 캡처만 해두고 나중에 시간 나면 찾아본다.", type: "NEUTRAL" },
      { text: "좋아요만 누르고 넘겼다가 정작 갈 때 이름이 기억 안 난다.", type: "P" },
    ],
  },
  {
    id: 267,
    dimension: "JP",
    question: "아이의 하원 후 일과(놀이터 → 간식 → 연습 → 저녁) 루틴에 대한 생각은?",
    options: [
      { text: "매일 정해진 루틴이 있어야 아이도 안정감을 느끼고 통제가 된다.", type: "J" },
      { text: "큰 틀만 지켜주고 컨디션 안 좋은 날은 유연하게 조정한다.", type: "NEUTRAL" },
      { text: "친구 만나면 더 노는 거고 비 오면 만화 보는 거지 루틴은 유동적이다.", type: "P" },
    ],
  },
  {
    id: 268,
    dimension: "JP",
    question: "겨울 모임 장소를 1주일 안에 확정 짓겠다는 회장의 공지가 떴다.",
    options: [
      { text: "인원 확정 마감일과 예약금 기한을 명확히 공지해야 혼선이 없다.", type: "J" },
      { text: "투표 결과 나오는 대로 따르기로 하고 편하게 기다린다.", type: "NEUTRAL" },
      { text: "연말엔 변수 많으니 대충 인원 잡고 당일 상황에 맞춰 움직이자.", type: "P" },
    ],
  },
  {
    id: 269,
    dimension: "JP",
    question: "코스트코나 대형마트에 장을 보러 갔을 때 나의 스타일은?",
    options: [
      { text: "재고 파악 후 살 품목 메모해 와서 해당 코너만 돌고 나온다.", type: "J" },
      { text: "꼭 살 것부터 담고 시식 코너 구경하며 한두 개만 더 산다.", type: "NEUTRAL" },
      { text: "구경하다가 원래 사려던 건 까먹고 세일 간식만 가득 사 온다.", type: "P" },
    ],
  },
  {
    id: 270,
    dimension: "JP",
    question: "조용한 카페에서 혼자 시간을 보낼 때 나의 모습은?",
    options: [
      { text: "오늘 처리할 일 목록을 정해두고 집중해서 끝낸 뒤 일어난다.", type: "J" },
      { text: "할 일도 조금 하면서 중간중간 쉬어가며 편하게 보낸다.", type: "NEUTRAL" },
      { text: "멍때리다 친구 톡 오면 수다 떨고 심심하면 산책 나간다.", type: "P" },
    ],
  },
  {
    id: 271,
    dimension: "JP",
    question: "아침에 눈 뜨자마자 계획 없이 떠나는 당일치기 즉흥 여행은?",
    options: [
      { text: "주차난에 웨이팅까지 고생할 확률이 높아 최소 하루 전엔 계획해야 해.", type: "J" },
      { text: "평일이나 한적한 곳이면 괜찮지만 연휴엔 좀 부담스럽다.", type: "NEUTRAL" },
      { text: "날씨 좋고 기분 내킬 때 바로 핸들 꺾는 게 인생의 꿀잼이지!", type: "P" },
    ],
  },
  {
    id: 272,
    dimension: "JP",
    question: "나원주 형이 '금주!'를 외친 지 25분 만에 다시 술병을 땄다. 나의 목표 관리는?",
    options: [
      { text: "한 번 선언하면 기간과 목표 수치를 정해두고 독하게 지켜낸다.", type: "J" },
      { text: "지키려고 노력은 하지만 가끔 예외를 두며 타협한다.", type: "NEUTRAL" },
      { text: "작심삼일도 열 번이면 한 달! 유연하게 수정하며 즐겁게 산다.", type: "P" },
    ],
  },
  {
    id: 273,
    dimension: "JP",
    question: "1월 1일 새해 첫날 아침, 나의 모습에 가장 가까운 것은?",
    options: [
      { text: "올해의 재무 목표, 건강 루틴, 여행 계획을 체계적으로 정리한다.", type: "J" },
      { text: "머릿속으로 굵직한 목표 1~2개만 생각해 두고 떡국을 먹는다.", type: "NEUTRAL" },
      { text: "아무 계획 없이 드라마 정주행하면서 푹 쉬는 게 최고!", type: "P" },
    ],
  },
  {
    id: 274,
    dimension: "JP",
    question: "작년에 가봤던 체험 농원이 가성비가 좋아서 올해 또 가자고 한다.",
    options: [
      { text: "검증된 데이터와 기록을 바탕으로 재방문하는 게 실패 확률 0%다.", type: "J" },
      { text: "가까우면 또 가고, 비슷한 가격에 더 좋은 곳 있으면 옮긴다.", type: "NEUTRAL" },
      { text: "작년에 가봤으니 올해는 안 가본 새로운 곳으로 모험해 보자!", type: "P" },
    ],
  },
  {
    id: 275,
    dimension: "JP",
    question: "총무가 숙소·입장료·식비 영수증을 모아 1원 단위까지 딱 맞춰 올렸다.",
    options: [
      { text: "항목별 분류하고 1원까지 딱 맞아떨어질 때 엄청난 쾌감을 느낀다.", type: "J" },
      { text: "고생했다고 감사 인사 남기고 나한테 할당된 금액만 확인한다.", type: "NEUTRAL" },
      { text: "계산은 총무님께 전적으로 맡기고 빠져나가는 돈만 확인한다.", type: "P" },
    ],
  },
  {
    id: 276,
    dimension: "JP",
    question: "내일 출근을 앞둔 밤, 나의 기상 알람 설정 스타일은?",
    options: [
      { text: "정해진 시간 알람 딱 1개 울리자마자 눈 뜨고 루틴대로 준비한다.", type: "J" },
      { text: "혹시 몰라 2개 정도만 맞춰두고 첫 번째나 두 번째에 일어난다.", type: "NEUTRAL" },
      { text: "5분 간격으로 7개 맞춰놓고 지각 직전에 빛의 속도로 씻고 나간다.", type: "P" },
    ],
  },
  {
    id: 277,
    dimension: "JP",
    question: "아이가 '유튜브 10분만 더 봐도 돼?'라고 협상해서 허락했다.",
    options: [
      { text: "10분 타이머 맞춰두고 삐삐 울리면 예외 없이 바로 끄게 한다.", type: "J" },
      { text: "시계 봐가며 10~15분 사이 적당한 타이밍에 마무리시킨다.", type: "NEUTRAL" },
      { text: "영상 클라이맥스면 '요것만 보고 꺼~' 하고 유하게 넘어가 준다.", type: "P" },
    ],
  },
  {
    id: 278,
    dimension: "JP",
    question: "회장이 1차 끝나고 갈 2차 후보 3군데를 미리 답사하고 영업시간을 체크했다.",
    options: [
      { text: "대인원이 움직이려면 플랜 A, B 사전 섭외가 프로페셔널한 진행이지!", type: "J" },
      { text: "미리 알아둬서 좋긴 한데 당일 분위기 따라 바뀔 수도 있다.", type: "NEUTRAL" },
      { text: "2차는 일단 배부른 정도 보고 길 가다 끌리는 데 들어가면 된다!", type: "P" },
    ],
  },
  {
    id: 279,
    dimension: "JP",
    question: "갯벌 여행에서 돌아온 날 밤, 잔뜩 쌓인 짐과 아이스박스 정리는?",
    options: [
      { text: "피곤해도 당일 밤에 세척·빨래·건조까지 다 끝내야 발 뻗고 잔다.", type: "J" },
      { text: "젖은 옷과 해산물만 먼저 처리하고 나머지는 다음 날 정리한다.", type: "NEUTRAL" },
      { text: "일단 현관에 던져두고 기절! 정리는 다음 주 주말에 천천히 한다.", type: "P" },
    ],
  },
  {
    id: 280,
    dimension: "JP",
    question: "아침에 영월 가려다 회사 일 때문에 창원 거쳐 양양으로 출장 코스가 바뀌었다.",
    options: [
      { text: "짜놓은 일정이 틀어지면 스트레스를 크게 받아 재정비 시간이 필요하다.", type: "J" },
      { text: "처음엔 당황스럽지만 어쩔 수 없으니 바뀐 대로 움직인다.", type: "NEUTRAL" },
      { text: "'오히려 좋아! 양양 간 김에 회나 먹고 오지 뭐~' 즉각 즐긴다.", type: "P" },
    ],
  },
  {
    id: 281,
    dimension: "JP",
    question: "어린이날 연휴에 아이와 팝업스토어나 키즈카페에 갈 때 준비는?",
    options: [
      { text: "운영 시간, 주차장, 유아 동반 식당까지 전날 밤에 완벽히 검색해 둔다.", type: "J" },
      { text: "가는 곳 위치랑 오픈 시간 정도만 확인하고 출발한다.", type: "NEUTRAL" },
      { text: "아침에 날씨 보고 아이에게 '어디 갈래?' 물어본 뒤 즉흥 출발한다.", type: "P" },
    ],
  },
  {
    id: 282,
    dimension: "JP",
    question: "동네 대형마트가 폐점 세일로 최대 60% 할인한다는 소식을 들었다.",
    options: [
      { text: "필요한 품목과 예산 상한선을 미리 정해두고 합리적으로 소비한다.", type: "J" },
      { text: "구경하러 갔다가 진짜 싼 생필품 몇 개만 골라서 사 온다.", type: "NEUTRAL" },
      { text: "'60% 할인!' 문구 보면 당장 필요 없는 물건까지 충동구매한다.", type: "P" },
    ],
  },
  {
    id: 283,
    dimension: "JP",
    question: "캠핑장 A존(바다뷰·선착순), B존(바람막이), S존(대형데크) 중 선택할 때?",
    options: [
      { text: "장단점을 비교 분석해서 가족 구성원과 장비 크기에 맞는 S존을 고른다.", type: "J" },
      { text: "다른 멤버들이 선호하는 구역에 무난하게 맞춘다.", type: "NEUTRAL" },
      { text: "일단 뷰 좋은 A존 선착순으로 들이대고 없으면 B존 가면 되지!", type: "P" },
    ],
  },
  {
    id: 284,
    dimension: "JP",
    question: "러닝이나 헬스 같은 운동을 할 때 나의 스타일은?",
    options: [
      { text: "주간 거리와 페이스 목표를 앱에 기록하며 계획적으로 관리한다.", type: "J" },
      { text: "일주일에 2~3번 정도만 꾸준히 하려고 노력한다.", type: "NEUTRAL" },
      { text: "컨디션 좋은 날엔 10km도 뛰고, 귀찮으면 한 달 내내 쉬는 기분파!", type: "P" },
    ],
  },
  {
    id: 285,
    dimension: "JP",
    question: "저녁 술자리 호출을 받았는데 스마트폰 배터리가 12% 남았다.",
    options: [
      { text: "보조배터리 풀충전 확인하고 케이블까지 파우치에 챙겨 나간다.", type: "J" },
      { text: "충전기 하나만 주머니에 챙겨서 술집 콘센트에 꽂아둔다.", type: "NEUTRAL" },
      { text: "집 갈 때까지 버티겠지 하고 나갔다가 2차 때 폰 꺼진다.", type: "P" },
    ],
  },
  {
    id: 286,
    dimension: "JP",
    question: "2차에서 12월·1월 생일자 합동 파티를 하기로 했다.",
    options: [
      { text: "케이크 픽업 시간, 초 개수, 라이터까지 사전에 완벽히 체크한다.", type: "J" },
      { text: "총무나 회장과 연락해서 빠진 준비물만 챙긴다.", type: "NEUTRAL" },
      { text: "2차 가는 길에 빵집이나 편의점 보이면 즉석으로 케이크 사 온다.", type: "P" },
    ],
  },
  {
    id: 287,
    dimension: "JP",
    question: "동네 맛집에 갔더니 웨이팅이 1시간이라고 한다.",
    options: [
      { text: "테이블링 원격 줄서기로 미리 걸어두고 시간에 맞춰 입장한다.", type: "J" },
      { text: "30분 이내면 기다리고 1시간이면 다른 곳을 알아본다.", type: "NEUTRAL" },
      { text: "줄 길면 옆집 가면 되고, 거기도 길면 포장해서 집에서 먹는다.", type: "P" },
    ],
  },
  {
    id: 288,
    dimension: "JP",
    question: "쓰고 있는 치약 회수 및 환불 안내 기사가 단톡방에 올라왔다.",
    options: [
      { text: "즉시 욕실 가서 제조번호 확인하고 해당되면 바로 환불 절차를 밟는다.", type: "J" },
      { text: "집에 들어가면 생각날 때 한 번쯤 확인해 본다.", type: "NEUTRAL" },
      { text: "'에이 설마 우리 집 게 걸리겠어~' 하고 그냥 쓰다가 까먹는다.", type: "P" },
    ],
  },
  {
    id: 289,
    dimension: "JP",
    question: "계절이 바뀔 때 옷장이나 캠핑 박스 정리하는 나의 스타일은?",
    options: [
      { text: "계절별·용도별로 리빙박스에 라벨링해서 다음 시즌에 1분 만에 꺼낸다.", type: "J" },
      { text: "입는 옷만 앞에 두고 안 입는 건 적당히 위로 올려둔다.", type: "NEUTRAL" },
      { text: "작년 옷이 어디 있는지 몰라 계절 바뀔 때마다 온 서랍을 다 뒤진다.", type: "P" },
    ],
  },
  {
    id: 290,
    dimension: "JP",
    question: "8월 캠핑 갈 때 밀키트(막창·오뎅탕 등)를 컬리로 시켜 갈까 고민 중이다.",
    options: [
      { text: "새벽배송 마감 전에 수령 날짜 맞춰 주문하고 보냉 상태까지 계산한다.", type: "J" },
      { text: "전날 동네 마트에서 눈에 보이는 밀키트 몇 개 집어 온다.", type: "NEUTRAL" },
      { text: "당일 아침 출발하면서 휴게소나 현지 하나로마트에서 즉흥으로 산다.", type: "P" },
    ],
  },
  {
    id: 291,
    dimension: "JP",
    question: "집에서 쓰는 스마트폰·태블릿 충전기 선 정리 스타일은?",
    options: [
      { text: "벨크로 타이로 묶어 책상 밑에 부착해 시각적으로 완벽히 정돈한다.", type: "J" },
      { text: "멀티충전기 한곳에 꽂아두되 선이 꼬이지만 않게 대충 둔다.", type: "NEUTRAL" },
      { text: "충전기는 침대 옆이나 소파 밑에 굴러다녀야 누워서 쓰기 제일 편하다!", type: "P" },
    ],
  },
  {
    id: 292,
    dimension: "JP",
    question: "연말 모임 전날 밤, 한 가족이 아이 열 때문에 못 온다고 연락이 왔다.",
    options: [
      { text: "혹시 모를 불참 변수까지 고려해 인원 변경 마감 시한을 미리 확인해 둔다.", type: "J" },
      { text: "식당에 전화해 한 테이블 줄일 수 있는지 가볍게 물어본다.", type: "NEUTRAL" },
      { text: "애 키우는 집은 당일 아침까지 모르는 거지! 자리 남으면 우리가 더 먹는다.", type: "P" },
    ],
  },
  {
    id: 293,
    dimension: "JP",
    question: "1박 2일 수련회를 가면서 집에 남을 남편 먹을 반찬을 준비했다.",
    options: [
      { text: "끼니별 반찬 통에 메모 붙이고 전자레인지 데우는 시간까지 적어둔다.", type: "J" },
      { text: "반찬 몇 개 해두고 '꺼내서 데워 먹어~' 말로만 남기고 간다.", type: "NEUTRAL" },
      { text: "냉장고에 재료 있으니 알아서 볶아 먹거나 배달 시켜 먹겠지~ 하고 떠난다.", type: "P" },
    ],
  },
  {
    id: 294,
    dimension: "JP",
    question: "여행 떠나기 전 자동차 주유하는 나의 타이밍은?",
    options: [
      { text: "연료 반 칸 남았을 때 최저가 주유소 검색해서 미리 가득 채워둔다.", type: "J" },
      { text: "출발 당일 집 근처 주유소 들러서 적당히 넣고 고속도로 탄다.", type: "NEUTRAL" },
      { text: "주유 경고등 켜지고 '주행 가능 20km' 뜰 때까지 버티다 눈에 띄는 데 들어간다.", type: "P" },
    ],
  },
  {
    id: 295,
    dimension: "JP",
    question: "새해 4대보험 요율 인상 안내문을 보며 나의 돈 관리 스타일은?",
    options: [
      { text: "고정비·변동비·여행 적금 통장을 쪼개 월별 한도를 엑셀로 관리한다.", type: "J" },
      { text: "통장 잔고만 가끔 확인하면서 크게 오버되지 않게 조절한다.", type: "NEUTRAL" },
      { text: "카드값 날아오면 '내가 뭘 이렇게 썼지?' 하고 다음 달에 아껴 쓰자고 다짐한다.", type: "P" },
    ],
  },
  {
    id: 296,
    dimension: "JP",
    question: "내일 아침 일찍 캠핑 출발을 앞둔 전날 밤 나의 모습은?",
    options: [
      { text: "아침에 바로 출발하게 트렁크에 캠핑 장비 적재까지 다 끝내고 잔다.", type: "J" },
      { text: "현관 앞에 짐만 모아두고 아침에 일어나서 차에 싣는다.", type: "NEUTRAL" },
      { text: "내일 씻고 한 번에 싣지 뭐~ 하다 밤늦게까지 유튜브 보고 늦잠 잔다.", type: "P" },
    ],
  },
  {
    id: 297,
    dimension: "JP",
    question: "단톡방에 모임 공지 글을 작성해 올릴 때 나의 스타일은?",
    options: [
      { text: "일시·장소·준비물·회비 순으로 번호 매기고 줄바꿈까지 칼같이 맞춘다.", type: "J" },
      { text: "날짜랑 장소, 시간만 굵직하게 적어서 깔끔하게 올린다.", type: "NEUTRAL" },
      { text: "'내일 6시 마곡역에서 보자 늦지 마' 한 줄 툭 던지고 나중에 추가한다.", type: "P" },
    ],
  },
  {
    id: 298,
    dimension: "JP",
    question: "갯벌에서 조개 잡다가 장갑에 구멍이 나서 새로 사야 한다.",
    options: [
      { text: "다음 일정 전에 사이즈와 방수 등급 확인해서 예비용까지 주문해 둔다.", type: "J" },
      { text: "다음에 마트 갈 일 있으면 해루질 장갑 하나 집어 온다.", type: "NEUTRAL" },
      { text: "당일 날 출발하면서 편의점 목장갑 사서 끼고 들어가면 다 똑같지 뭐~", type: "P" },
    ],
  },
  {
    id: 299,
    dimension: "JP",
    question: "총무가 '정산 끝났으니 시간 되실 때 입금해 주세요'라고 올렸다.",
    options: [
      { text: "메시지 확인 즉시 은행 앱 열어 10초 만에 송금하고 완료 댓글을 단다.", type: "J" },
      { text: "퇴근길이나 자기 전에 잊지 않고 송금해 둔다.", type: "NEUTRAL" },
      { text: "까먹고 있다가 다음 날 정산 독촉 알림 뜰 때 '아 맞다!' 하고 보낸다.", type: "P" },
    ],
  },
  {
    id: 300,
    dimension: "JP",
    question: "드디어 마지막 300번 문항! 테스트를 끝까지 다 푼 나의 소감은?",
    options: [
      { text: "결과 나오자마자 링크 복사해 단톡방에 공유하고 멤버 유형까지 비교한다!", type: "J" },
      { text: "내 결과 흥미롭게 읽어보고 다른 멤버들 궁금할 때쯤 슬쩍 올려본다.", type: "NEUTRAL" },
      { text: "결과 보고 피식 웃으며 '재밌네 ㅋㅋ' 한 마디 남기고 유튜브로 돌아간다!", type: "P" },
    ],
  },
];

export const results: Record<
  string,
  {
    figure: string;
    image: string;
    nickname: string;
    desc: string;
    goodMatch: string;
    badMatch: string;
  }
> = {
  ESTJ: {
    figure: "이순신 장군",
    image: "/characters/estj.webp",
    nickname: "투표 미참여자는 수장시켜버릴 판옥선 함대장",
    desc: "이순신 장군이 명량해전을 설계하듯, 1박 2일 펜션 동선부터 장보기 품목, 투표 마감 시간까지 분 단위로 쪼개서 지휘하는 추진력의 화신! 단톡방에서 다들 딴소리할 때 특수문자 공지 하나로 기강을 꽉 잡습니다. 까칠해 보여도 뒤에선 총알(회비·팁)을 아끼지 않는 든든한 사령관 타입입니다.",
    goodMatch: "ISFJ 나이팅게일 (지휘관 뒤에서 1원 단위 칼정산으로 보급 챙기는 참모)",
    badMatch: "INFP 반 고흐 (공지 안 읽고 '어? 오늘 모이는 날이었어?' 묻는 자유영혼)",
  },
  ESTP: {
    figure: "어니스트 헤밍웨이",
    image: "/characters/estp.webp",
    nickname: "새벽 150km 밟아 태안 바닷물을 갈라버리는 야생의 사나이",
    desc: "청새치 한 마리 잡으려고 쿠바 바다로 뛰어들던 헤밍웨이처럼, 소라·바지락·쭈꾸미 소식만 들리면 만사를 제치고 갯벌로 돌진하는 행동파! 복잡한 계획표는 집어던지고 일단 몸부터 부딪히며 술자리와 여행의 텐션을 폭발시키는 요놈스 공식 에너자이저입니다.",
    goodMatch: "ESFP 프레디 머큐리 (어디든 콜! 외치며 같이 사고 치는 찰떡 콤비)",
    badMatch: "INTJ 제갈량 (출발 3일 전부터 소비전력(W)과 간조 시간 계산하는 전략가)",
  },
  ESFJ: {
    figure: "유재석",
    image: "/characters/esfj.webp",
    nickname: "단톡방 오디오 1초도 안 비게 만드는 국민 MC형 마당발",
    desc: "유재석이 무한도전 멤버들을 조율하듯, 소외되는 멤버 없이 생일부터 맛집·핫플 정보까지 싹 챙기는 분위기 메이커! 해감 귀찮으면 4시간 동안 조개를 다 삶아버리는 화끈함과, 누가 무슨 드립을 쳐도 찰떡같이 받아주는 리액션 부자입니다.",
    goodMatch: "ISTP 키아누 리브스 (말은 없어도 시키는 일은 묵묵히 다 해주는 짝꿍)",
    badMatch: "INTP 아인슈타인 ('그거 스펙상 오버스펙이야'라며 찬물 끼얹는 팩트 폭격기)",
  },
  ESFP: {
    figure: "프레디 머큐리",
    image: "/characters/esfp.webp",
    nickname: "낮엔 금주 선언, 밤 12시엔 외계어 록스타",
    desc: "런닝셔츠 바람으로 웸블리 스타디움을 찢어놓던 프레디 머큐리처럼, 술잔만 잡으면 단톡방과 노래방을 단독 콘서트장으로 만들어버리는 흥의 화신! '오늘부터 금주'를 외친 지 25분 만에 다시 술병을 따고, 다음 날 흑역사 엽사마저 웃음으로 승화시키는 천생 연예인입니다.",
    goodMatch: "ISFJ 나이팅게일 (새벽에 길 잃은 록스타를 무사히 귀가시키는 구원자)",
    badMatch: "ISTJ 다산 정약용 (12시 땡 하면 칼귀가 원칙을 들이미는 선비)",
  },
  ENTJ: {
    figure: "스티브 잡스",
    image: "/characters/entj.webp",
    nickname: "타협은 없다! 10분 만에 여행지 꽂고 출발하는 불도저 CEO",
    desc: "아이폰 프레젠테이션을 밀어붙이던 스티브 잡스처럼, 우유부단하게 고민하는 꼴을 못 보고 '그냥 질러!'를 외치는 결단력의 소유자! 159만 원짜리 장비도 10개월 할부로 화끈하게 결제하고, 놀 때도 일할 때도 확실한 결과물을 뽑아내는 카리스마 리더입니다.",
    goodMatch: "INTP 아인슈타인 (CEO의 무모한 아이디어를 현실 스펙으로 검증해 주는 브레인)",
    badMatch: "ISFP 밥 로스 ('난 못 가요ㅠㅠ' 이불 속에 누워 꿈쩍 안 하는 집돌이)",
  },
  ENTP: {
    figure: "일론 머스크",
    image: "/characters/entp.webp",
    nickname: "화성 갈 뻔한 6차선 칼치기 논리의 괴짜 변론가",
    desc: "화성 이주 계획을 떠들며 트위터를 뒤집어놓는 일론 머스크처럼, 상식을 파괴하는 논리로 단톡방을 초토화시키는 재치꾼! '급하면 6차선도 들어가는 거야'라며 독자적인 철학을 설파하다가도, 막상 20분 푼 심리테스트에 결제창이 뜨면 쿨하게 뒤로 가기를 누르는 현실파입니다.",
    goodMatch: "INFJ 마하트마 간디 (어이없어하면서도 허허 웃으며 다 받아주는 보살)",
    badMatch: "ESTJ 이순신 장군 (규칙대로 투표 안 하면 즉시 처단하는 원칙주의자)",
  },
  ENFJ: {
    figure: "오프라 윈프리",
    image: "/characters/enfj.webp",
    nickname: "영월·창원·양양 실시간 출장도 축제로 바꾸는 긍정의 여왕",
    desc: "전 세계인의 마음을 움직이던 오프라 윈프리처럼, 어떤 돌발 상황에서도 따뜻한 리액션과 긍정 에너지로 주변 사람들을 무장해제시키는 비타민! 결혼식 다음 날 출근을 해도, 출장 코스가 하루에 세 번 바뀌어도 '재밌겠네 ㅋㅋ' 하고 웃어넘기는 강철 멘탈의 소유자입니다.",
    goodMatch: "ENFP 로빈 윌리엄스 (어디든 같이 놀러 가자고 꼬시면 바로 콜 외치는 친구)",
    badMatch: "ISTJ 다산 정약용 (계획이 1cm라도 틀어지면 스트레스받는 고지식파)",
  },
  ENFP: {
    figure: "로빈 윌리엄스",
    image: "/characters/enfp.webp",
    nickname: "줄넘기 405개 뛰고 엠밸리 카지노 밤새 달리는 열정 만렙",
    desc: "영화 '죽은 시인의 사회'에서 책상 위에 올라가던 로빈 윌리엄스처럼, 호기심과 장난기가 폭발하는 자유로운 영혼! 오락기와 파티가 있는 곳이라면 세수도 잊고 밤을 지새우며, 처음 보는 사람과도 5분 만에 바나나를 나눠 먹는 핵인싸 기질의 소유자입니다.",
    goodMatch: "ESFJ 유재석 (엉뚱한 드립과 에너지를 찰떡같이 받아주는 진행자)",
    badMatch: "INTJ 제갈량 ('자정 넘었으니 이제 취침할 시간입니다' 칼차단 전략가)",
  },
  ISTJ: {
    figure: "다산 정약용",
    image: "/characters/istj.webp",
    nickname: "영수증 1원 오차도 허용하지 않는 실학파 칼정산러",
    desc: "목민심서를 집필하던 다산 정약용처럼, 숙박비·입장료·팁 1만 원까지 1원 단위 오차 없이 장부를 맞춰내는 인간 엑셀! 검증되지 않은 맛집이나 무계획 급출발은 질색이며, 묵묵히 자기 몫을 완벽하게 해내어 모임의 기둥 역할을 톡톡히 해냅니다.",
    goodMatch: "ESTJ 이순신 장군 (공지 올리면 바로 장부 펴고 정산 판 깔아주는 콤비)",
    badMatch: "ESFP 프레디 머큐리 (술 취해서 어제 회비 냈는지 기억 못 하는 록스타)",
  },
  ISTP: {
    figure: "키아누 리브스",
    image: "/characters/istp.webp",
    nickname: "1년에 카톡 두 마디 남기고 홀연히 사라지는 전설의 고독한 킬러",
    desc: "존 윅처럼 말수는 극도로 적지만 결정적인 순간에 한 방을 보여주는 신비주의 끝판왕! 단톡방에 수백 개의 톡이 쌓여도 묵묵히 관망하다가 '나 당일', '고마워' 단 두 마디로 공지사항에 박제되는 쿨함의 결정체입니다. 귀찮은 건 딱 질색이지만 내 사람 챙길 땐 확실합니다.",
    goodMatch: "ESFJ 유재석 (말 없어도 눈빛만 보고 메뉴와 자리를 알아서 챙겨주는 센스쟁이)",
    badMatch: "ENFJ 오프라 윈프리 (계속 말 걸고 감정 표현과 리액션을 요구하는 인싸)",
  },
  ISFJ: {
    figure: "플로렌스 나이팅게일",
    image: "/characters/isfj.webp",
    nickname: "등불 들고 취객 수습부터 상비약까지 챙기는 요놈스의 수호천사",
    desc: "크림전쟁의 야전병원을 누비던 나이팅게일처럼, 티 내지 않고 뒤에서 모두의 컨디션과 뒤처리를 챙기는 헌신의 아이콘! 정은 넘치지만 선은 넘지 않으며, 새벽에 길 잃은 취객을 구조하고 아이들 약과 간식까지 꼼꼼히 챙기는 따뜻한 보살 멘탈의 소유자입니다.",
    goodMatch: "ESFP 프레디 머큐리 (손은 많이 가지만 미워할 수 없는 사고뭉치 짝꿍)",
    badMatch: "ENTP 일론 머스크 (사사건건 논리로 따지고 들며 감정을 긁는 스타일)",
  },
  ISFP: {
    figure: "밥 로스",
    image: "/characters/isfp.webp",
    nickname: "'어때요, 참 쉽죠?' 이불 속에서 평화를 그리는 집돌이 화가",
    desc: "'어때요, 참 쉽죠?'라며 온화하게 미소 짓던 밥 로스처럼, 경쟁이나 다툼 없이 평화로운 누워있기를 사랑하는 온순한 예술가! '난 못 가요ㅠㅠ', '어디든 좋아요~'를 외치며 한 발 물러서 있지만, 막상 모임에 나오면 누구보다 순하게 분위기를 맞추는 착한 성품의 소유자입니다.",
    goodMatch: "ENFJ 오프라 윈프리 (부담 주지 않고 따뜻하게 칭찬하며 이끌어주는 리더)",
    badMatch: "ESTJ 이순신 장군 (불참 사유를 끝까지 추궁하는 엄격한 사령관)",
  },
  INTJ: {
    figure: "제갈량",
    image: "/characters/intj.webp",
    nickname: "캠핑장 소비전력(W)부터 물때·우천 플랜B까지 꿰뚫는 와룡선생",
    desc: "적벽대전의 동남풍을 예측하던 제갈량처럼, 캠핑장 전기 히터 허용 와트수(300W)부터 간조 시간, 우천 시 백업 카페까지 완벽히 시뮬레이션하는 치밀한 전략가! 남들이 무계획으로 헤맬 때 조용히 비단 주머니(해결책)를 꺼내 판을 정리하는 숨은 실세입니다.",
    goodMatch: "INTP 아인슈타인 (데이터센터급 정보력으로 밤새 티키타카 되는 파트너)",
    badMatch: "ESFP 프레디 머큐리 (아무 준비 없이 몸만 와서 판을 뒤엎는 즉흥파)",
  },
  INTP: {
    figure: "알베르트 아인슈타인",
    image: "/characters/intp.webp",
    nickname: "9년 전 흑역사까지 저장해 둔 인간 데이터센터 & 팩트 폭격기",
    desc: "상대성 이론을 끄적이던 아인슈타인처럼, 엉뚱한 상상력과 날카로운 팩트 폭격을 동시에 구사하는 사색가! '이 P들아 결정 좀 해'라고 외치면서도 정작 본인은 '내일은 내일의 내가'를 시전하며, 멤버들의 과거 굴욕 사진을 아카이빙해 적재적소에 투하하는 천재적 장난꾸러기입니다.",
    goodMatch: "INTJ 제갈량 (감정 소모 없이 핵심만 짚어내는 현실 콤비)",
    badMatch: "ESFJ 유재석 (논리보다 감정적인 폭풍 공감을 100% 요구하는 타입)",
  },
  INFJ: {
    figure: "마하트마 간디",
    image: "/characters/infj.webp",
    nickname: "물레 돌리며 단톡방 흐름을 꿰뚫어 보는 조용한 현자",
    desc: "묵묵히 물레를 돌리며 시대를 통찰하던 간디처럼, 평소엔 조용히 관망하다가 결정적인 순간에 본질을 찌르는 한 마디를 던지는 통찰가! 겉으로는 온화해 보이지만 머릿속으로는 이미 10년 뒤 요놈스 실버타운 배정표까지 다 그려놓은 깊은 속내의 소유자입니다.",
    goodMatch: "ENFP 로빈 윌리엄스 (엉뚱하고 순수한 에너지로 웃음을 주는 비타민)",
    badMatch: "ESTP 어니스트 헤밍웨이 (앞뒤 안 재고 일단 지르고 보는 막무가내 행동파)",
  },
  INFP: {
    figure: "빈센트 반 고흐",
    image: "/characters/infp.webp",
    nickname: "밤하늘 별빛과 불멍에 취해 감수성 폭발하는 낭만 화가",
    desc: "별이 빛나는 밤을 그리던 반 고흐처럼, 노을 지는 하늘 사진 한 장에도 감동하고 타닥타닥 타오르는 장작불 앞에서 깊은 사색에 잠기는 낭만주의자! 현실적인 계산보다는 사람들과의 따뜻한 추억을 소중히 여기며, 가끔 현실 도피를 꿈꾸지만 결국 요놈스를 사랑하는 의리파입니다.",
    goodMatch: "ENFJ 오프라 윈프리 (감수성을 100% 이해하고 따뜻하게 품어주는 리더)",
    badMatch: "ESTJ 이순신 장군 (감성 빼고 현실적인 팩트와 규칙만 강조하는 타입)",
  },
};
