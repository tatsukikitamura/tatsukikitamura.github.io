import type { Locale } from '../config';

// Project detail page: /projects/atcoder
// Bullet markers ("• " / "—") are added by the page markup, not stored here.
const ja = {
  title: 'AtCoder - 競技プログラミング',
  description:
    '北村健紀の AtCoder 取り組み。Algorithm 茶 / Heuristic 青（最高レート1603）。約2年継続中、AHC78位・黄色パフォーマンス記録。',
  period: '2024年4月〜現在',
  overviewBody:
    'AtCoder は、制限時間内にプログラミングの問題を解くコンテスト。2024年4月から Python と C++ で参加している。Algorithm 部門は茶色、Heuristic 部門は青色（最高レート1603）。AHC では78位（黄色パフォーマンス）を取った。',
  stats: [
    { heading: 'Algorithm部門', value: '茶色' },
    { heading: 'Heuristic部門', value: '青色（最高レート1603）' },
    { heading: 'AHC最高成績', value: '78位・黄色パフォーマンス' },
  ],
  languages: '使用言語',
  approach: {
    heading: '取り組み方',
    items: [
      '毎週のコンテストに参加している',
      'Algorithm 部門（正確さと速さを競う）と Heuristic 部門（試行錯誤でよりよい解を探す）の両方に出ている',
      '始めた頃は知らないアルゴリズムばかりだったので、「競技プログラミングの鉄則」などの本で体系的に学んだ',
    ],
  },
  efforts: {
    heading: '続けていること',
    items: [
      'わからないところは AI に聞いたり本で調べたりしている',
      '解けなかった問題は、解説を読んだあと自分で実装し直している',
      'グラフと動的計画法が苦手だったので、その分野を重点的に解いた',
    ],
  },
  profileLabel: 'AtCoder Profile',
};

type AtcoderDict = typeof ja;

const en: AtcoderDict = {
  title: 'AtCoder - Competitive programming',
  description:
    "Tatsuki Kitamura's AtCoder record: Algorithm brown / Heuristic blue (max rating 1603). About two years of continuous practice; 78th place with a yellow performance in an AHC.",
  period: 'Apr 2024 — present',
  overviewBody:
    'AtCoder is a contest where you solve programming problems within a time limit. I’ve been competing in Python and C++ since April 2024. Algorithm: brown. Heuristic: blue (peak rating 1603). In an AHC I placed 78th with a yellow performance.',
  stats: [
    { heading: 'Algorithm division', value: 'Brown' },
    { heading: 'Heuristic division', value: 'Blue (peak rating 1603)' },
    { heading: 'Best AHC result', value: '78th place, yellow performance' },
  ],
  languages: 'Languages',
  approach: {
    heading: 'How I practise',
    items: [
      'Take part in the weekly contests',
      'Compete in both the Algorithm division (accuracy and speed) and the Heuristic division (finding better solutions by trial and error)',
      'When I started, most algorithms were new to me, so I studied them systematically from books such as “Competitive Programming: Tessoku”',
    ],
  },
  efforts: {
    heading: 'What I keep doing',
    items: [
      'Ask AI or check books when I don’t understand something',
      'Re-implement every problem I couldn’t solve after reading the editorial',
      'Graphs and dynamic programming were weak spots, so I focused on problems in those areas',
    ],
  },
  profileLabel: 'AtCoder Profile',
};

const zh: AtcoderDict = {
  title: 'AtCoder - 竞技编程',
  description:
    '北村健纪的 AtCoder 参与情况。Algorithm 棕色 / Heuristic 蓝色（最高 rating 1603）。持续约两年，AHC 第 78 名・黄色 performance。',
  period: '2024年4月〜至今',
  overviewBody:
    'AtCoder 是在限定时间内解编程题的比赛。我从 2024 年 4 月开始用 Python 和 C++ 参赛。Algorithm 部门为茶色，Heuristic 部门为蓝色（最高评分 1603）。在 AHC 中获得第 78 名（黄色表现分）。',
  stats: [
    { heading: 'Algorithm 部门', value: '茶色' },
    { heading: 'Heuristic 部门', value: '蓝色（最高评分 1603）' },
    { heading: 'AHC 最佳成绩', value: '第 78 名・黄色表现分' },
  ],
  languages: '使用语言',
  approach: {
    heading: '练习方式',
    items: [
      '参加每周的比赛',
      '同时参加 Algorithm 部门（比拼正确性和速度）和 Heuristic 部门（反复试错寻找更好的解）',
      '刚开始时大部分算法都没见过，所以用《竞技编程的铁则》等书系统地学习',
    ],
  },
  efforts: {
    heading: '坚持在做的事',
    items: [
      '不懂的地方会问 AI 或查书',
      '没解出来的题，读完题解后自己重新实现',
      '图论和动态规划是弱项，所以重点练习了这些领域的题',
    ],
  },
  profileLabel: 'AtCoder Profile',
};

const ko: AtcoderDict = {
  title: 'AtCoder - 경쟁 프로그래밍',
  description:
    '키타무라 타츠키의 AtCoder 활동. Algorithm 갈색 / Heuristic 파랑 (최고 레이팅 1603). 약 2년째 계속 중, AHC 78위·노랑 퍼포먼스 기록.',
  period: '2024년 4월〜현재',
  overviewBody:
    'AtCoder는 제한 시간 안에 프로그래밍 문제를 푸는 대회다. 2024년 4월부터 Python과 C++로 참가하고 있다. Algorithm 부문은 갈색, Heuristic 부문은 파란색(최고 레이트 1603). AHC에서는 78위(노란색 퍼포먼스)를 기록했다.',
  stats: [
    { heading: 'Algorithm 부문', value: '갈색' },
    { heading: 'Heuristic 부문', value: '파란색(최고 레이트 1603)' },
    { heading: 'AHC 최고 성적', value: '78위·노란색 퍼포먼스' },
  ],
  languages: '사용 언어',
  approach: {
    heading: '연습 방법',
    items: [
      '매주 열리는 대회에 참가한다',
      'Algorithm 부문(정확성과 속도)과 Heuristic 부문(시행착오로 더 좋은 해를 찾음)에 모두 나간다',
      '처음에는 모르는 알고리즘이 대부분이어서 『경쟁 프로그래밍의 철칙』 같은 책으로 체계적으로 공부했다',
    ],
  },
  efforts: {
    heading: '꾸준히 하는 것',
    items: [
      '모르는 부분은 AI에게 묻거나 책에서 찾아본다',
      '못 푼 문제는 해설을 읽은 뒤 직접 다시 구현한다',
      '그래프와 동적 계획법이 약해서 그 분야 문제를 집중적으로 풀었다',
    ],
  },
  profileLabel: 'AtCoder Profile',
};

const atcoder: Record<Locale, AtcoderDict> = { ja, en, zh, ko };
export default atcoder;
