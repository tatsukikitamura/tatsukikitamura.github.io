import type { Locale } from '../config';

// Strings for /projects/mbti-app. Section headings shared with other project
// pages (overview, tech stack, outcomes, learnings, links, ...) live in common.ts.
const ja = {
  title: 'MBTI × 生成AI体験アプリ',
  description:
    '北村健紀が開発した MBTI × 生成AI 体験アプリ。物語形式の診断で無意識の価値観を引き出す、Ruby on Rails + OpenAI API のWebアプリ。',
  heading: 'MBTI × 生成AI体験アプリ',
  period: '2024年6月〜2024年8月（3ヵ月）',
  overview:
    'MBTI 診断と生成 AI を組み合わせた Web アプリ。回答から MBTI タイプを推定し、AI が音楽・写真・ストーリーを生成する。企画から公開まで一人で作った。',
  problem: {
    heading: 'きっかけ',
    intro: '既存の MBTI 診断アプリには、次の問題があった。',
    items: [
      '• 質問同士につながりがないので、回答に迷いやすい',
      '• 用意された質問に自分を当てはめる形式なので、本来の性格を測りにくい',
    ],
  },
  features: {
    heading: '作ったもの',
    story: {
      heading: '物語モード',
      items: [
        '• ホラー・アドベンチャー・ミステリー、オリジナルの「クリエイター」などから世界を選ぶと、AI が状況を生成し、ユーザーは選択肢を選んで物語を進める',
        '• 質問に自分を当てはめる形式だと本来の性格を測りにくいので、物語の中での選択から価値観や行動パターンを読み取るようにした',
      ],
    },
    result: {
      heading: '診断結果の出し方',
      body: '回答だけで決めるより納得しやすいように、物語の内容も加味して MBTI タイプを出すようにした',
    },
    technical: {
      heading: '実装',
      items: [
        '• OpenAI API の呼び出しを1か所にまとめ、エラーが起きたときは別の処理に切り替えるようにした',
        '• AI の出力の質を上げるために、前の回答の内容と何問目かによって物語の段階を変えた',
      ],
    },
  },
};

type MbtiDict = typeof ja;

const en: MbtiDict = {
  title: 'MBTI × Generative AI Experience App',
  description:
    'An MBTI × generative AI experience app built by Tatsuki Kitamura. A Ruby on Rails + OpenAI API web app whose story-driven assessment draws out unconscious values.',
  heading: 'MBTI × Generative AI Experience App',
  period: 'Jun 2024 — Aug 2024 (3 months)',
  overview:
    'A web app that combines an MBTI assessment with generative AI. It estimates your MBTI type from your answers, and the AI generates music, images and a story. I built it alone, from planning to launch.',
  problem: {
    heading: 'Why I built it',
    intro: 'Existing MBTI apps had two problems:',
    items: [
      '• The questions aren’t connected to each other, so they’re easy to get stuck on',
      '• You have to fit yourself into pre-written questions, so it’s hard to measure your actual personality',
    ],
  },
  features: {
    heading: 'What I built',
    story: {
      heading: 'Story mode',
      items: [
        '• Pick a world such as Horror, Adventure, Mystery or the original “Creator”; the AI generates situations and you move the story forward by choosing options',
        '• Fitting yourself into pre-written questions makes your actual personality hard to measure, so the app reads values and behaviour patterns from the choices you make in the story',
      ],
    },
    result: {
      heading: 'How the result is decided',
      body: 'To make the result easier to accept than one based on answers alone, the MBTI type also takes the content of the story into account',
    },
    technical: {
      heading: 'Implementation',
      items: [
        '• Put all OpenAI API calls in one place and switch to a fallback path when an error occurs',
        '• To improve the AI’s output, the story moves to a different stage depending on the previous answers and the question number',
      ],
    },
  },
};

const zh: MbtiDict = {
  title: 'MBTI × 生成式 AI 体验应用',
  description:
    '北村健纪开发的 MBTI × 生成式 AI 体验应用。通过故事形式的测试引出潜意识中的价值观，基于 Ruby on Rails + OpenAI API 的 Web 应用。',
  heading: 'MBTI × 生成式 AI 体验应用',
  period: '2024年6月〜2024年8月（3个月）',
  overview:
    '把 MBTI 测试和生成式 AI 结合起来的 Web 应用。根据回答推测 MBTI 类型，再由 AI 生成音乐、图片和故事。从策划到上线都由我一人完成。',
  problem: {
    heading: '起因',
    intro: '现有的 MBTI 测试应用有以下问题：',
    items: [
      '• 题目之间没有关联，回答时容易犹豫',
      '• 需要把自己套进事先准备好的题目里，难以测出真实的性格',
    ],
  },
  features: {
    heading: '做了什么',
    story: {
      heading: '故事模式',
      items: [
        '• 从恐怖、冒险、悬疑以及原创的“创作者”等世界中选一个后，AI 会生成情境，用户通过选择选项推进故事',
        '• 把自己套进题目的形式难以测出真实的性格，所以改为从故事中的选择里读取价值观和行为模式',
      ],
    },
    result: {
      heading: '诊断结果的得出方式',
      body: '为了让结果比只看回答更容易被接受，得出 MBTI 类型时也考虑了故事的内容',
    },
    technical: {
      heading: '实现',
      items: [
        '• 把 OpenAI API 的调用集中到一处，出错时切换到其他处理',
        '• 为了提高 AI 输出的质量，根据之前回答的内容和题目序号改变故事的阶段',
      ],
    },
  },
};

const ko: MbtiDict = {
  title: 'MBTI × 생성형 AI 체험 앱',
  description:
    '키타무라 타츠키가 개발한 MBTI × 생성형 AI 체험 앱. 이야기 형식의 진단으로 무의식적인 가치관을 끌어내는 Ruby on Rails + OpenAI API 웹 앱.',
  heading: 'MBTI × 생성형 AI 체험 앱',
  period: '2024년 6월〜2024년 8월 (3개월)',
  overview:
    'MBTI 검사와 생성형 AI를 결합한 웹 앱. 답변으로 MBTI 유형을 추정하고, AI가 음악·사진·이야기를 생성한다. 기획부터 공개까지 혼자 만들었다.',
  problem: {
    heading: '계기',
    intro: '기존 MBTI 검사 앱에는 다음과 같은 문제가 있었다.',
    items: [
      '• 질문끼리 연결이 없어서 답하기 망설여지기 쉽다',
      '• 준비된 질문에 자신을 끼워 맞추는 형식이라 본래 성격을 측정하기 어렵다',
    ],
  },
  features: {
    heading: '만든 것',
    story: {
      heading: '이야기 모드',
      items: [
        '• 호러·어드벤처·미스터리, 오리지널 ‘크리에이터’ 등에서 세계를 고르면 AI가 상황을 생성하고, 사용자는 선택지를 골라 이야기를 진행한다',
        '• 질문에 자신을 끼워 맞추는 형식으로는 본래 성격을 측정하기 어려워서, 이야기 속 선택에서 가치관과 행동 패턴을 읽어 내도록 했다',
      ],
    },
    result: {
      heading: '결과를 내는 방식',
      body: '답변만으로 정할 때보다 납득하기 쉽도록, 이야기 내용도 반영해 MBTI 유형을 낸다',
    },
    technical: {
      heading: '구현',
      items: [
        '• OpenAI API 호출을 한곳에 모으고, 오류가 나면 다른 처리로 전환하도록 했다',
        '• AI 출력의 질을 높이기 위해, 이전 답변 내용과 몇 번째 질문인지에 따라 이야기 단계를 바꿨다',
      ],
    },
  },
};

const mbti: Record<Locale, MbtiDict> = { ja, en, zh, ko };
export default mbti;
