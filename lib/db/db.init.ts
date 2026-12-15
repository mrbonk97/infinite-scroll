import type Database from "better-sqlite3";

export function dbInit(db: Database.Database) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS posts (
      id        INTEGER PRIMARY KEY,
      title     TEXT NOT NULL,
      content   TEXT NOT NULL,
      author    TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      imageUrl  TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS posts_created_at_id
      ON posts (createdAt DESC, id DESC);
  `);

  if (db.prepare("SELECT 1 FROM posts LIMIT 1").get()) return;

  const seed = db.transaction(() => {
    db.exec(`
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (1, '소금빵 첫입', '바닥에 고인 버터가 과자처럼 구워졌다.', 'bread.log', '2026-11-24T09:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (2, '겹겹이', '반으로 가르니 작은 동굴이 한가득.', 'miso_daily', '2026-11-24T10:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (3, '공원 점심', '잠봉이 삐져나올 만큼 넉넉한 샌드위치.', 'cafe.walk', '2026-11-24T11:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (4, '사과의 계절', '파이 안에 사과가 아직 아삭하다.', 'yuna.zip', '2026-11-24T12:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (5, '팥 한가득', '할머니랑 우유 한 잔씩 놓고 나눠 먹었다.', 'oven_note', '2026-11-24T13:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (6, '긴 바게트', '가방 밖으로 빵이 한 뼘이나 나왔다.', 'june.table', '2026-11-24T14:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (7, '레몬 한 방울', '마들렌 위 설탕 옷이 새콤해서 눈이 번쩍.', 'butter.day', '2026-11-24T15:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (8, '돌돌 말린 아침', '시나몬 향에 알람보다 먼저 깼다.', 'haneul_park', '2026-11-24T16:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (9, '올리브유 한 접시', '치아바타로 마지막 한 방울까지 싹.', 'crumbs.jpg', '2026-11-24T17:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (10, '식빵 끝자리', '우리 집에선 양쪽 귀가 제일 먼저 사라진다.', 'soo_bakes', '2026-11-24T18:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (11, '초코 줄무늬', '손끝에 묻은 초콜릿까지 오늘의 간식.', 'bom.pic', '2026-11-24T19:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (12, '반듯한 스콘', '결 따라 둘로 갈라 잼을 듬뿍 발랐다.', 'bread.log', '2026-11-24T20:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (13, '베이글 연습', '크림치즈를 빵만큼 두껍게 발라 봤다.', 'miso_daily', '2026-11-24T21:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (14, '밤 찾기', '식빵을 어디로 잘라도 통밤이 나온다.', 'cafe.walk', '2026-11-24T22:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (15, '작은 금괴', '휘낭시에 모서리가 유난히 쫀득했다.', 'yuna.zip', '2026-11-24T23:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (16, '커스터드 물결', '타르트를 살짝 흔드니 가운데가 출렁인다.', 'oven_note', '2026-11-25T00:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (17, '포카치아 구멍', '움푹한 자리마다 향긋한 기름이 고여 있다.', 'june.table', '2026-11-25T01:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (18, '첫 딸기', '크림 사이 빨간 단면이 꼭 하트 같다.', 'butter.day', '2026-11-25T02:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (19, '호두 소리', '고요한 아침에 혼자 오독오독.', 'haneul_park', '2026-11-25T03:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (20, '초콜릿 두 줄', '뺑 오 쇼콜라 양 끝에서 한 입씩.', 'crumbs.jpg', '2026-11-25T04:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (21, '창가 한 자리', '버스 세 대가 지나갈 동안 빵 하나를 천천히 먹었다.', 'soo_bakes', '2026-11-25T05:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (22, '종이봉투', '따끈한 빵을 안고 걸으니 손난로가 따로 없다.', 'bom.pic', '2026-11-25T06:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (23, '화요일의 단골', '사장님이 먼저 늘 먹던 걸 꺼내 주셨다.', 'bread.log', '2026-11-25T07:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (24, '비 피하기', '소나기가 그칠 때쯤 식빵이 나왔다.', 'miso_daily', '2026-11-25T08:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (25, '뒤늦은 아침', '정오에 먹어도 첫 끼면 아침이지.', 'cafe.walk', '2026-11-25T09:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (26, '오픈 십 분 전', '유리 너머로 마지막 설탕이 내려앉는 중.', 'yuna.zip', '2026-11-25T10:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (27, '둘이서 셋', '하나씩 고르고 하나는 반씩 맛보기로 했다.', 'oven_note', '2026-11-25T11:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (28, '부스러기 지도', '검은 코트를 입은 날엔 꼭 크루아상이 당긴다.', 'june.table', '2026-11-25T12:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (29, '테라스 개시', '외투 없이 바깥에서 커피를 마신 올해 첫날.', 'butter.day', '2026-11-25T13:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (30, '빵집 앞 자전거', '바구니에 바게트가 딱 맞게 들어간다.', 'haneul_park', '2026-11-25T14:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (31, '작은 선물', '동료 책상에 좋아한다던 쿠키를 놓고 왔다.', 'crumbs.jpg', '2026-11-25T15:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (32, '노란 집게', '어릴 때 다니던 제과점도 이 색이었다.', 'soo_bakes', '2026-11-25T16:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (33, '골목 한 바퀴', '빵 나오는 시간까지 동네 고양이 구경.', 'bom.pic', '2026-11-25T17:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (34, '토스트 타이밍', '가장자리가 갈색으로 바뀌는 순간 꺼내기.', 'bread.log', '2026-11-25T18:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (35, '아빠의 주문', '전화기 너머로 소보로 두 개만 꼭 사 오란다.', 'miso_daily', '2026-11-25T19:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (36, '오늘의 수프', '단호박 수프에 담근 빵이 노랗게 물들었다.', 'cafe.walk', '2026-11-25T20:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (37, '한 입 교환', '네가 고른 쪽이 늘 더 맛있는 이유가 뭘까.', 'yuna.zip', '2026-11-25T21:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (38, '새벽 작업실', '불 켜진 주방에서 반죽을 둥글리고 있었다.', 'oven_note', '2026-11-25T22:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (39, '우유 수염', '크림빵 먹은 동생 얼굴에 하얀 선이 생겼다.', 'june.table', '2026-11-25T23:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (40, '늦은 퇴근', '마지막 남은 샌드위치가 저녁을 살렸다.', 'butter.day', '2026-11-26T00:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (41, '빵과 시집', '시 한 편 읽고 한 조각 떼어 먹는 오후.', 'haneul_park', '2026-11-26T01:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (42, '주말 줄서기', '앞사람이 추천해 준 무화과 빵으로 결정.', 'crumbs.jpg', '2026-11-26T02:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (43, '떨어진 잼', '냉장고 구석 유자청이 꽤 훌륭한 대타였다.', 'soo_bakes', '2026-11-26T03:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (44, '반가운 재회', '이사 전 자주 가던 빵집이 역 앞에 돌아왔다.', 'bom.pic', '2026-11-26T04:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (45, '저녁 여섯 시', '진열장 조명이 켜지니 껍질이 더 노릇해 보인다.', 'bread.log', '2026-11-26T05:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (46, '식탁 위 소풍', '비가 와서 돗자리 대신 체크 식탁보를 펼쳤다.', 'miso_daily', '2026-11-26T06:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (47, '빵 칼 데뷔', '식빵을 이렇게 얇게 자를 수 있다니.', 'cafe.walk', '2026-11-26T07:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (48, '봄나들이', '벚꽃 한 장이 샌드위치 포장지에 앉았다.', 'yuna.zip', '2026-11-26T08:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (49, '미니 사이즈', '손바닥만 한 식빵도 봉투는 똑같이 생겼다.', 'oven_note', '2026-11-26T09:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (50, '쉰 번째 기록', '처음 찍은 빵 사진을 보니 접시만 그대로다.', 'june.table', '2026-11-26T10:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (51, '복숭아 토스트', '흘러내리는 과즙까지 빵에 적셔 먹기.', 'butter.day', '2026-11-26T11:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (52, '자두잼 개봉', '엄마가 보내 준 여름을 병째 열었다.', 'haneul_park', '2026-11-26T12:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (53, '초록 포도', '알알이 올려 놓으니 작은 정원이 됐다.', 'crumbs.jpg', '2026-11-26T13:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (54, '블루베리 얼룩', '손가락 끝이 보랏빛으로 변했다.', 'soo_bakes', '2026-11-26T14:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (55, '무화과 단면', '씨앗이 별처럼 촘촘히 박혀 있다.', 'bom.pic', '2026-11-26T15:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (56, '살구 한 병', '산미 있는 잼에 무염 버터가 잘 맞는다.', 'bread.log', '2026-11-26T16:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (57, '귤 샌드', '통귤을 넣고 잘랐더니 꽃이 피었다.', 'miso_daily', '2026-11-26T17:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (58, '배와 치즈', '얇게 썬 배가 짭짤한 치즈랑 의외로 찰떡.', 'cafe.walk', '2026-11-26T18:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (59, '바나나 구이', '팬에 남은 캐러멜도 식빵으로 닦았다.', 'yuna.zip', '2026-11-26T19:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (60, '망고 산', '크림보다 과일이 두 배는 많아 보인다.', 'oven_note', '2026-11-26T20:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (61, '체리 데니시', '꼭지 두 개가 나란히 올라가 귀여웠다.', 'june.table', '2026-11-26T21:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (62, '라임 향기', '제스트 조금에 크림 맛이 확 달라진다.', 'butter.day', '2026-11-26T22:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (63, '파인애플 번', '격자무늬를 한 칸씩 떼어 먹었다.', 'haneul_park', '2026-11-26T23:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (64, '오렌지 필', '씹을수록 뒤늦게 찾아오는 쌉쌀함.', 'crumbs.jpg', '2026-11-27T00:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (65, '키위 한 줄', '도시락 뚜껑을 여니 초록 눈동자가 가득.', 'soo_bakes', '2026-11-27T01:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (66, '코코넛 눈', '접시까지 하얗게 덮은 가느다란 가루.', 'bom.pic', '2026-11-27T02:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (67, '홍시 크림', '잘 익은 감을 으깨서 빵 사이에 쏙.', 'bread.log', '2026-11-27T03:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (68, '냉동 딸기', '아직 살짝 얼어 있어 아이스크림 같다.', 'miso_daily', '2026-11-27T04:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (69, '석류알', '붉은 보석 몇 알로 완성한 오픈 샌드.', 'cafe.walk', '2026-11-27T05:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (70, '건포도 논쟁', '친구가 골라낸 건포도는 전부 내 몫.', 'yuna.zip', '2026-11-27T06:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (71, '검은깨 라테', '빵 한 입마다 고소함을 두 배로.', 'oven_note', '2026-11-27T07:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (72, '진한 홍차', '우유를 조금 넣으니 스콘이 생각났다.', 'june.table', '2026-11-27T08:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (73, '얼음 동동', '뜨거운 팥도넛 옆엔 시원한 보리차.', 'butter.day', '2026-11-27T09:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (74, '첫 드립', '물을 너무 많이 부었지만 쿠키 덕에 괜찮았다.', 'haneul_park', '2026-11-27T10:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (75, '샷 추가', '달달한 케이크 앞에선 커피를 진하게.', 'crumbs.jpg', '2026-11-27T11:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (76, '오트 밀크', '구운 곡물 냄새가 통밀빵과 닮았다.', 'soo_bakes', '2026-11-27T12:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (77, '민트 잎 두 장', '레몬차 위로 작은 초록 배가 떠 있다.', 'bom.pic', '2026-11-27T13:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (78, '빈 잔', '리필하러 간 사이 내 빵이 반으로 줄었다.', 'bread.log', '2026-11-27T14:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (79, '오늘은 디카페인', '밤에도 커피와 빵을 포기할 수 없지.', 'miso_daily', '2026-11-27T15:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (80, '차가운 우유', '초코칩 쿠키를 담그고 셋까지 세기.', 'cafe.walk', '2026-11-27T16:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (81, '밀크티 병', '마개를 여니 얼그레이 향이 먼저 인사한다.', 'yuna.zip', '2026-11-27T17:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (82, '라테 그림', '고양이 얼굴을 피해 가장자리로 마셨다.', 'oven_note', '2026-11-27T18:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (83, '말차 한 모금', '하얀 생크림 뒤에 남는 쌉싸래한 여운.', 'june.table', '2026-11-27T19:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (84, '따뜻한 코코아', '마시멜로가 녹을 때까지 기다리는 중.', 'butter.day', '2026-11-27T20:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (85, '자몽 에이드', '줄지어 올라가는 기포를 한참 바라봤다.', 'haneul_park', '2026-11-27T21:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (86, '컵 두 개', '뜨거운 것과 차가운 것 사이에서 결국 둘 다.', 'crumbs.jpg', '2026-11-27T22:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (87, '커피 얼음', '마지막 한 모금까지 진한 맛이 남았다.', 'soo_bakes', '2026-11-27T23:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (88, '시럽 반만', '오늘은 빵에 설탕이 넉넉하니까.', 'bom.pic', '2026-11-28T00:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (89, '유리잔 너머', '창문 무늬가 커피 위에 거꾸로 비친다.', 'bread.log', '2026-11-28T01:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (90, '보온병 소풍', '산 정상에서 꺼낸 커피와 찌그러진 모닝빵.', 'miso_daily', '2026-11-28T02:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (91, '흑당 한 숟갈', '식빵에 뿌리고 구웠더니 달고나 향이 난다.', 'cafe.walk', '2026-11-28T03:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (92, '물 한 컵', '좋아하는 빵은 맹물이랑 먹을 때 제일 선명하다.', 'yuna.zip', '2026-11-28T04:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (93, '생강차 한 잔', '목도리를 풀고 매운 향에 코부터 녹였다.', 'oven_note', '2026-11-28T05:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (94, '콜드브루 병', '주말 브런치를 위해 어젯밤부터 내려 뒀다.', 'june.table', '2026-11-28T06:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (95, '찻잔 받침', '쿠키 하나 올릴 자리가 절묘하게 남는다.', 'butter.day', '2026-11-28T07:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (96, '거품 산', '카푸치노 위에 시나몬을 살짝 뿌렸다.', 'haneul_park', '2026-11-28T08:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (97, '복숭아 아이스티', '매콤한 소시지 빵 뒤에 딱 한 모금.', 'crumbs.jpg', '2026-11-28T09:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (98, '원두 고르기', '오늘은 견과류 맛이 난다는 쪽에 한 표.', 'soo_bakes', '2026-11-28T10:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (99, '빨간 머그', '겨울만 되면 꺼내는 두툼한 컵과 단팥빵.', 'bom.pic', '2026-11-28T11:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
      INSERT INTO posts (id, title, content, author, createdAt, imageUrl) VALUES (100, '백 번째 아침', '커피 내리는 사이 토스트 굽는 솜씨가 늘었다.', 'bread.log', '2026-11-28T12:09:29.082Z', '/sample.jpg') ON CONFLICT(id) DO NOTHING;
    `);
  });
  seed();
}
