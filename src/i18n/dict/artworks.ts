import type { Locale } from '../config';

const ja = {
  title: 'Artworks - 制作アートワーク',
  description:
    '北村健紀（Tatsuki Kitamura）のアートワーク集。フライヤー、Tシャツ、Web ページなどのグラフィック制作物をまとめています。',
  /** Two lines of the hero paragraph (joined by a responsive <br />). */
  hero: [
    'フライヤー、Tシャツ、Web ページ。',
    '手を動かして作ったグラフィックをここに集めていきます。',
  ],
  works: {
    bubbles: {
      title: '気泡とり',
      description: '保護フィルムを貼ったときの気泡をカーソルで押し出して抜く、体験型の実験ページ。',
    },
    /** Alt text only; the image is shown with no caption. */
    studyLog: {
      alt: '学習記録アプリの週間レポート（2022年7月19日〜25日）のスクリーンショット',
    },
    kurobeHan: {
      alt: '「陸月拾肆日 黒部班 始動」と書かれた黒地の告知画像',
    },
    firstDjing: {
      alt: 'SoundCloud プレーヤー: First DJing / Galaxy Studio',
    },
    alpsRoutes: {
      alt: '2026年度の山行計画のポスター。北アルプスの縦走ルートを裏銀座側と表銀座側に分けて描いた地図',
    },
    orecchiProfile: {
      alt: '「おれっち」のプロフィール画面のスクリーンショット。犬の前足を握ったアイコンに、自己紹介「ハメながらハメ外したい」、2フォロー・5フォロワー',
    },
  },
  placeholders: {
    flyer: '一枚もののフライヤー',
    tshirt: 'Tシャツのグラフィック',
    web: '実験的な Web ページ',
  },
};

type ArtworksDict = typeof ja;

const en: ArtworksDict = {
  title: 'Artworks - Graphic work',
  description:
    'A collection of artwork by Tatsuki Kitamura: flyers, T-shirts, web pages and other graphic pieces.',
  hero: ['Flyers, T-shirts, web pages.', 'A growing collection of graphics I made by hand.'],
  works: {
    bubbles: {
      title: 'Bubble Removal',
      description:
        'An interactive experiment: push out the air bubbles trapped under a freshly applied screen protector with your cursor.',
    },
    studyLog: {
      alt: 'Screenshot of a weekly report from a study-tracking app (July 19–25, 2022)',
    },
    kurobeHan: {
      alt: 'Announcement graphic on black reading “陸月拾肆日 黒部班 始動” (June 14: the Kurobe team starts)',
    },
    firstDjing: {
      alt: 'SoundCloud player: First DJing / Galaxy Studio',
    },
    alpsRoutes: {
      alt: 'Poster of the 2026 hiking plan: a map of Northern Alps traverse routes, split into the Ura-Ginza and Omote-Ginza sides',
    },
    orecchiProfile: {
      alt: 'Screenshot of the profile of “おれっち”: an icon of a hand holding a dog’s paw, the bio “ハメながらハメ外したい”, 2 following and 5 followers',
    },
  },
  placeholders: {
    flyer: 'Single-sheet flyers',
    tshirt: 'T-shirt graphics',
    web: 'Experimental web pages',
  },
};

const zh: ArtworksDict = {
  title: 'Artworks - 作品集',
  description: '北村健纪（Tatsuki Kitamura）的艺术作品集。汇集了传单、T恤、网页等平面设计作品。',
  hero: ['传单、T恤、网页。', '亲手做出来的图形作品，都会陆续汇集在这里。'],
  works: {
    bubbles: {
      title: '除气泡',
      description: '用光标把贴保护膜时产生的气泡推出去的体验型实验页面。',
    },
    studyLog: {
      alt: '学习记录应用的周报截图（2022年7月19日至25日）',
    },
    kurobeHan: {
      alt: '黑底告示图片，写着「陸月拾肆日 黒部班 始動」（6月14日 黑部班启动）',
    },
    firstDjing: {
      alt: 'SoundCloud 播放器：First DJing / Galaxy Studio',
    },
    alpsRoutes: {
      alt: '2026年度登山计划海报：将北阿尔卑斯的纵走路线分为里银座和表银座两侧绘制的地图',
    },
    orecchiProfile: {
      alt: '「おれっち」的个人主页截图：握着狗爪的头像，简介「ハメながらハメ外したい」，关注 2、粉丝 5',
    },
  },
  placeholders: {
    flyer: '单页传单',
    tshirt: 'T恤图案',
    web: '实验性网页',
  },
};

const ko: ArtworksDict = {
  title: 'Artworks - 제작 아트워크',
  description:
    '키타무라 타츠키(Tatsuki Kitamura)의 아트워크 모음. 플라이어, 티셔츠, 웹 페이지 등 그래픽 제작물을 모았습니다.',
  hero: ['플라이어, 티셔츠, 웹 페이지.', '직접 손을 움직여 만든 그래픽을 이곳에 모아 갑니다.'],
  works: {
    bubbles: {
      title: '기포 빼기',
      description: '보호 필름을 붙였을 때 생기는 기포를 커서로 밀어내 빼는 체험형 실험 페이지.',
    },
    studyLog: {
      alt: '학습 기록 앱의 주간 리포트 스크린샷 (2022년 7월 19일~25일)',
    },
    kurobeHan: {
      alt: '검은 바탕에 「陸月拾肆日 黒部班 始動」(6월 14일 구로베 반 시동)이라고 적힌 공지 이미지',
    },
    firstDjing: {
      alt: 'SoundCloud 플레이어: First DJing / Galaxy Studio',
    },
    alpsRoutes: {
      alt: '2026년도 산행 계획 포스터. 북알프스 종주 루트를 우라긴자 쪽과 오모테긴자 쪽으로 나누어 그린 지도',
    },
    orecchiProfile: {
      alt: '「おれっち」의 프로필 화면 스크린샷. 강아지 앞발을 잡은 아이콘, 자기소개 「ハメながらハメ外したい」, 팔로우 2·팔로워 5',
    },
  },
  placeholders: {
    flyer: '한 장짜리 플라이어',
    tshirt: '티셔츠 그래픽',
    web: '실험적인 웹 페이지',
  },
};

const artworks: Record<Locale, ArtworksDict> = { ja, en, zh, ko };
export default artworks;
