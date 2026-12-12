import type { Locale } from '../config';

// Strings for /projects/opendata. Section headings shared with other project
// pages (overview, tech stack, links, demoClosed, closed) live in common.ts.

/** One feature card. `body` and `items` are HTML strings we author (set:html). */
type FeatureCard = {
  title: string;
  body: string;
  /** Bullet list under the body; empty for cards without a list. */
  items: string[];
};

const ja = {
  title: 'ノー遅延乗り換え - Open Data Challenge 2025',
  description:
    '北村健紀が開発した「ノー遅延乗り換え」。未来の遅延リスクを予測するルート検索アプリ。公共交通オープンデータチャレンジ2025 出品作品。',
  heading: 'ノー遅延乗り換え',
  badge: '公共交通オープンデータチャレンジ2025',
  period: '2025年10月〜現在（個人開発）',
  overview: {
    // rich
    body: '既存の乗換案内は現在の遅延しか分からないので、<strong>未来の遅延リスク</strong>を予測するルート検索アプリを作った。数ヶ月分のリアルタイム運行データを集めて解析し、ルートごとの遅延リスクを出している。',
  },
  features: {
    heading: '主な機能',
    cards: [
      {
        title: '1. 経路探索エンジン',
        body: '欲しい探索が既存の API ではできなかったので、Dijkstra 法をもとに経路探索を自分で実装した。',
        items: [
          '<strong>可変トランスファーバッファ</strong>: 乗り換えにかける時間を変えて探索し、遅延をどこまで許容するかに応じたルートを出す',
          '<strong>ペナルティ法</strong>: 似たルートばかり出ないように、一度出たルートにペナルティを付けて探索し直し、物理的に違う代替ルートを出す',
        ],
      },
      {
        title: '2. 遅延リスクの予測',
        body: 'ODPT API などから運行データを10分ごとに集めて蓄積し、数ヶ月分を解析している。',
        items: [
          '曜日・時間帯・路線ごとの遅延の傾向を統計的に出す（例：「金曜18時台の XX 線は遅延確率が30%高い」）',
          '今は平常運行でも、過去の傾向から遅延しやすいルートには警告を出す',
        ],
      },
      {
        title: '3. AIコンシェルジュ',
        body: '数値だけでは伝わらない情報（例：イベント終了後の混雑）もあるので、GPT-4o-mini で文章のアドバイスを出すようにした。',
        items: [],
      },
    ] as FeatureCard[],
  },
  contest: 'コンテスト',
};

type OpendataDict = typeof ja;

const en: OpendataDict = {
  title: 'No-Delay Transfer - Open Data Challenge 2025',
  description:
    '"No-Delay Transfer", built by Tatsuki Kitamura: a route search app that predicts future delay risk. Entered in the Public Transportation Open Data Challenge 2025.',
  heading: 'No-Delay Transfer',
  badge: 'Public Transportation Open Data Challenge 2025',
  period: 'Oct 2025 — present (personal project)',
  overview: {
    // rich
    body: 'Existing route planners only show current delays, so I built a route search app that predicts <strong>future delay risk</strong>. It collects and analyses months of real-time operation data and shows a delay risk for each route.',
  },
  features: {
    heading: 'Key features',
    cards: [
      {
        title: '1. Route search engine',
        body: 'Existing APIs couldn’t do the kind of search I needed, so I implemented route search myself, based on Dijkstra’s algorithm.',
        items: [
          '<strong>Variable transfer buffer</strong>: searches with different transfer times, giving routes that match how much delay you can tolerate',
          '<strong>Penalty method</strong>: to avoid near-identical routes, routes already found get a penalty and the search runs again, producing physically different alternatives',
        ],
      },
      {
        title: '2. Delay risk prediction',
        body: 'Operation data from the ODPT API and other sources is collected every 10 minutes, and several months of it are analysed.',
        items: [
          'Works out delay trends by day, time and line (e.g. “the XX Line is 30% more likely to be delayed around 18:00 on Fridays”)',
          'Shows a warning on routes that tend to get delayed, even if service is normal right now',
        ],
      },
      {
        title: '3. AI concierge',
        body: 'Some things don’t come across in numbers (e.g. crowds after an event ends), so GPT-4o-mini adds written advice.',
        items: [],
      },
    ],
  },
  contest: 'Contest',
};

const zh: OpendataDict = {
  title: '零延误换乘 - Open Data Challenge 2025',
  description:
    '北村健纪开发的“零延误换乘”。预测未来延误风险的路线搜索应用。公共交通开放数据挑战赛 2025 参赛作品。',
  heading: '零延误换乘',
  badge: '公共交通开放数据挑战赛2025',
  period: '2025年10月〜至今（个人开发）',
  overview: {
    // rich
    body: '现有的换乘查询只能显示当前的延误，所以做了一个预测<strong>未来延误风险</strong>的路线搜索应用。收集并分析几个月的实时运行数据，为每条路线给出延误风险。',
  },
  features: {
    heading: '主要功能',
    cards: [
      {
        title: '1. 路径搜索引擎',
        body: '现成的 API 做不到我想要的搜索方式，所以基于 Dijkstra 算法自己实现了路径搜索。',
        items: [
          '<strong>可变换乘缓冲</strong>：用不同的换乘时间进行搜索，给出符合可接受延误程度的路线',
          '<strong>惩罚法</strong>：为了避免只出现相似的路线，给已找到的路线加上惩罚后重新搜索，得出物理上不同的备选路线',
        ],
      },
      {
        title: '2. 延误风险预测',
        body: '每 10 分钟从 ODPT API 等收集并积累运行数据，分析几个月的数据。',
        items: [
          '按星期、时段、线路统计延误趋势（例：“周五 18 点左右 XX 线的延误概率高 30%”）',
          '即使现在正常运行，对根据过去趋势容易延误的路线也会显示警告',
        ],
      },
      {
        title: '3. AI 顾问',
        body: '有些信息光靠数字传达不了（例：活动结束后的拥挤），所以用 GPT-4o-mini 给出文字建议。',
        items: [],
      },
    ],
  },
  contest: '比赛',
};

const ko: OpendataDict = {
  title: '노 지연 환승 - Open Data Challenge 2025',
  description:
    '키타무라 타츠키가 개발한 "노 지연 환승". 미래의 지연 리스크를 예측하는 경로 검색 앱. 공공교통 오픈데이터 챌린지 2025 출품작.',
  heading: '노 지연 환승',
  badge: '공공교통 오픈데이터 챌린지 2025',
  period: '2025년 10월〜현재 (개인 개발)',
  overview: {
    // rich
    body: '기존 환승 안내는 현재 지연만 알려 주기 때문에, <strong>미래의 지연 위험</strong>을 예측하는 경로 검색 앱을 만들었다. 몇 달 치 실시간 운행 데이터를 모아 분석하고, 경로마다 지연 위험을 보여 준다.',
  },
  features: {
    heading: '주요 기능',
    cards: [
      {
        title: '1. 경로 탐색 엔진',
        body: '원하는 탐색 방식을 기존 API로는 할 수 없어서, Dijkstra 법을 바탕으로 경로 탐색을 직접 구현했다.',
        items: [
          '<strong>가변 환승 버퍼</strong>: 환승 시간을 바꿔 가며 탐색해, 지연을 어느 정도 허용할지에 맞는 경로를 낸다',
          '<strong>페널티 법</strong>: 비슷한 경로만 나오지 않도록, 이미 나온 경로에 페널티를 주고 다시 탐색해 물리적으로 다른 대체 경로를 낸다',
        ],
      },
      {
        title: '2. 지연 위험 예측',
        body: 'ODPT API 등에서 운행 데이터를 10분마다 모아 쌓고, 몇 달 치를 분석한다.',
        items: [
          '요일·시간대·노선별 지연 경향을 통계적으로 구한다(예: “금요일 18시대 XX선은 지연 확률이 30% 높다”)',
          '지금은 정상 운행이라도 과거 경향상 지연되기 쉬운 경로에는 경고를 표시한다',
        ],
      },
      {
        title: '3. AI 컨시어지',
        body: '숫자만으로는 전달되지 않는 정보(예: 이벤트 종료 후 혼잡)도 있어서, GPT-4o-mini로 글로 된 조언을 덧붙였다.',
        items: [],
      },
    ],
  },
  contest: '콘테스트',
};

const opendata: Record<Locale, OpendataDict> = { ja, en, zh, ko };
export default opendata;
