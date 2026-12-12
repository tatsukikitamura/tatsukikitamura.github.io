import type { Locale } from '../config';

/** One block inside a timeline card: a small heading followed by bullets or a paragraph. */
export type ExperienceSection =
  { heading: string; bullets: string[] } | { heading: string; paragraph: string };

/** One timeline card. Which optional keys are present decides which body markup is rendered. */
export type ExperienceEntry = {
  title: string;
  period: string;
  org?: string;
  sections?: ExperienceSection[];
  paragraphs?: string[];
  paragraph?: string;
  tags?: string[];
};

const ja = {
  title: 'Experience - 経験・実績',
  description:
    '北村健紀の経験・実績。Gravity Game Arise でのQA・デバッグ（2年）、ハッカソン参加、イベント運営、教育経験など。',
  heading: 'Experience',
  subtitle: '経験・実績',
  workHeading: 'Work & Activities',
  educationHeading: 'Education',
  entries: {
    qa: {
      title: 'QA・デバッグ',
      period: '2023年4月 — 2025年4月（2年間）',
      org: 'Gravity Game Arise',
      paragraphs: [
        '5人のデバッグチームで、モバイルと Steam 向けのゲームの不具合を探して再現手順をまとめ、Backlog で報告していた。テストケースの作成・実行と、バグのステータス管理も担当した。',
        'リリース前の機能で、ゲーム内の隠し機能に関するバグを見つけた。通常の手順では再現できなかったので、ログファイルを読んで発生条件を特定し、開発チームに共有した。修正はリリースに間に合った。',
      ],
      tags: ['Backlog', 'バグ管理', 'テスト設計'],
    },
    event: {
      title: 'イベント運営（企画責任者）',
      period: '2025年3月',
      org: '岳文会（山岳サークル） / SHIBUYA DAIA',
      paragraphs: [
        '山岳サークルの卒業生追い出しイベント（約75名）を、渋谷のライブハウス SHIBUYA DAIA で開いた。日程調整、会場手配、参加費の設定、告知、参加者管理、当日の進行、会計まで担当した。',
        '会場のオーナーが QA のアルバイト先で知り合った方だったので、通常より安く借りられた。',
        '次の年も同じ形で開けるように、告知から会計報告までの流れを資料にして後輩に渡した。2026年3月には、後輩がその資料を使って同じ会場で開くことが決まった。',
      ],
      tags: ['企画', '会計', '約75名'],
    },
    hackathon: {
      title: 'PR TIMESハッカソン',
      period: '2025年8月（3日間）',
      org: 'PR TIMES主催 / 4人チーム',
      paragraphs: [
        'PR TIMES 主催のハッカソンで、プレスリリースを AI で添削する Web アプリを4人で作った。',
        '自分はバックエンドを担当し、フロントエンドから受け取った文章を AI API に渡して結果を返す API を実装した。',
        '3日間で4人が同時にコードを書くと競合が起きやすいので、ブランチを分けて開発し、プルリクエストでレビューしてからマージする運用にした。',
      ],
      tags: ['チーム開発', '生成AI', 'Git運用'],
    },
    tutor: {
      title: '塾講師',
      period: '約1年間',
      paragraphs: [
        '小学生から高校生に、数学・英語・理科を教えた。',
        '最初は説明がうまく伝わらなかったので、「結論→理由→具体例」の順で話すようにし、板書とメモの書き方も変えた。',
      ],
      tags: ['数学', '英語', '理科'],
    },
    dj: {
      title: 'DJサークル',
      period: '1年間',
      paragraph: 'サークルのイベントで DJ をしていた。フロアの反応を見て次の曲を決めていた。',
    },
  },
  education: {
    school: '早稲田大学',
    department: '教育学部 数学科',
  },
};

type ExperienceDict = typeof ja;

const en: ExperienceDict = {
  title: 'Experience - Work & Activities',
  description:
    'Experience and achievements of Tatsuki Kitamura: two years of QA and debugging at Gravity Game Arise, hackathons, event management, and teaching.',
  heading: 'Experience',
  subtitle: 'Work & activities',
  workHeading: 'Work & Activities',
  educationHeading: 'Education',
  entries: {
    qa: {
      title: 'QA & Debugging',
      period: 'Apr 2023 — Apr 2025 (2 years)',
      org: 'Gravity Game Arise',
      paragraphs: [
        'On a five-person debugging team, I hunted for bugs in games for mobile and Steam, wrote up reproduction steps and reported them in Backlog. I also wrote and ran test cases and tracked bug status.',
        'Before a release, I found a bug in one of the game’s hidden features. It couldn’t be reproduced with the normal steps, so I read through the log files, pinned down the conditions that triggered it and passed them to the developers. The fix made it into the release.',
      ],
      tags: ['Backlog', 'Bug tracking', 'Test design'],
    },
    event: {
      title: 'Event management (lead organiser)',
      period: 'Mar 2025',
      org: 'Gakubunkai (mountaineering club) / SHIBUYA DAIA',
      paragraphs: [
        'Organised the mountaineering club’s farewell party for graduating members (about 75 people) at SHIBUYA DAIA, a live house in Shibuya. I handled scheduling, booking the venue, setting the ticket price, promotion, attendee management, running the day and the accounts.',
        'The venue’s owner was someone I had met through my QA job, so we got it cheaper than usual.',
        'So the event could be run the same way the next year, I documented the whole flow from promotion to the final accounts and handed it to the younger members. They decided to use it to hold the event at the same venue in March 2026.',
      ],
      tags: ['Planning', 'Accounting', 'About 75 attendees'],
    },
    hackathon: {
      title: 'PR TIMES Hackathon',
      period: 'Aug 2025 (3 days)',
      org: 'Hosted by PR TIMES / team of 4',
      paragraphs: [
        'At a hackathon hosted by PR TIMES, four of us built a web app that proofreads press releases with AI.',
        'I worked on the backend and built the API that takes text from the frontend, passes it to the AI API and returns the result.',
        'With four people writing code at once over three days, conflicts were likely, so we worked on separate branches and merged only after reviewing pull requests.',
      ],
      tags: ['Team development', 'Generative AI', 'Git workflow'],
    },
    tutor: {
      title: 'Cram school tutor',
      period: 'About 1 year',
      paragraphs: [
        'Taught maths, English and science to students from elementary to high school.',
        'My explanations didn’t land at first, so I started explaining in the order “conclusion → reason → example” and changed how I laid out the whiteboard and notes.',
      ],
      tags: ['Maths', 'English', 'Science'],
    },
    dj: {
      title: 'DJ club',
      period: '1 year',
      paragraph: 'DJed at club events, choosing the next track by watching how the floor reacted.',
    },
  },
  education: {
    school: 'Waseda University',
    department: 'School of Education, Department of Mathematics',
  },
};

const zh: ExperienceDict = {
  title: 'Experience - 经历与成果',
  description:
    '北村健纪的经历与成果。在 Gravity Game Arise 从事 QA・调试（2年）、参加黑客松、活动运营、教学经验等。',
  heading: 'Experience',
  subtitle: '经历与成果',
  workHeading: 'Work & Activities',
  educationHeading: 'Education',
  entries: {
    qa: {
      title: 'QA・调试',
      period: '2023年4月 — 2025年4月（2年）',
      org: 'Gravity Game Arise',
      paragraphs: [
        '在 5 人的调试团队中，查找面向手机和 Steam 的游戏中的缺陷，整理复现步骤并在 Backlog 上报告。也负责编写和执行测试用例，以及管理缺陷状态。',
        '发布前，在游戏的一个隐藏功能中发现了缺陷。按常规步骤无法复现，所以我阅读日志文件找出了触发条件，并共享给开发团队。修复赶在了发布之前。',
      ],
      tags: ['Backlog', 'Bug 管理', '测试设计'],
    },
    event: {
      title: '活动运营（策划负责人）',
      period: '2025年3月',
      org: '岳文会（登山社团） / SHIBUYA DAIA',
      paragraphs: [
        '在涩谷的 Live House「SHIBUYA DAIA」举办了登山社团的毕业生欢送活动（约 75 人）。日程协调、场地预订、参加费设定、宣传、参加者管理、当天主持和会计都由我负责。',
        '场地老板是我在 QA 兼职时认识的人，所以以比平时便宜的价格借到了场地。',
        '为了让下一年也能用同样的方式举办，我把从宣传到会计报告的流程整理成资料交给了学弟学妹。他们决定在 2026 年 3 月用这份资料在同一场地举办。',
      ],
      tags: ['策划', '会计', '约 75 人'],
    },
    hackathon: {
      title: 'PR TIMES 黑客松',
      period: '2025年8月（3天）',
      org: 'PR TIMES 主办 / 4人团队',
      paragraphs: [
        '在 PR TIMES 主办的黑客松上，4 人团队开发了一个用 AI 修改新闻稿的 Web 应用。',
        '我负责后端，实现了接收前端传来的文本、交给 AI API 处理并返回结果的 API。',
        '3 天内 4 个人同时写代码容易产生冲突，所以按分支开发，通过 Pull Request 审查后再合并。',
      ],
      tags: ['团队开发', '生成式 AI', 'Git 运用'],
    },
    tutor: {
      title: '补习班讲师',
      period: '约1年',
      paragraphs: [
        '给小学生到高中生教数学、英语和理科。',
        '一开始讲解不太能让学生听懂，所以改为按“结论→理由→具体例子”的顺序讲，也改变了板书和笔记的写法。',
      ],
      tags: ['数学', '英语', '理科'],
    },
    dj: {
      title: 'DJ 社团',
      period: '1年',
      paragraph: '在社团活动中担任 DJ，看着舞池的反应决定下一首歌。',
    },
  },
  education: {
    school: '早稻田大学',
    department: '教育学部 数学系',
  },
};

const ko: ExperienceDict = {
  title: 'Experience - 경험·실적',
  description:
    '키타무라 타츠키의 경험·실적. Gravity Game Arise에서의 QA·디버깅(2년), 해커톤 참가, 이벤트 운영, 교육 경험 등.',
  heading: 'Experience',
  subtitle: '경험·실적',
  workHeading: 'Work & Activities',
  educationHeading: 'Education',
  entries: {
    qa: {
      title: 'QA·디버깅',
      period: '2023년 4월 — 2025년 4월 (2년)',
      org: 'Gravity Game Arise',
      paragraphs: [
        '5명 규모의 디버깅 팀에서 모바일·Steam용 게임의 버그를 찾아 재현 절차를 정리하고 Backlog로 보고했다. 테스트 케이스 작성·실행과 버그 상태 관리도 맡았다.',
        '출시 전 기능에서 게임 속 숨겨진 기능과 관련된 버그를 발견했다. 일반적인 절차로는 재현되지 않아서 로그 파일을 읽고 발생 조건을 특정해 개발팀에 공유했다. 수정은 출시 전에 완료됐다.',
      ],
      tags: ['Backlog', '버그 관리', '테스트 설계'],
    },
    event: {
      title: '이벤트 운영 (기획 책임자)',
      period: '2025년 3월',
      org: '가쿠분카이 (산악 동아리) / SHIBUYA DAIA',
      paragraphs: [
        '시부야의 라이브하우스 SHIBUYA DAIA에서 산악 동아리의 졸업생 환송 이벤트(약 75명)를 열었다. 일정 조율, 장소 섭외, 참가비 설정, 홍보, 참가자 관리, 당일 진행, 회계까지 맡았다.',
        '장소 오너가 QA 아르바이트에서 알게 된 분이라서 평소보다 저렴하게 빌릴 수 있었다.',
        '다음 해에도 같은 방식으로 열 수 있도록 홍보부터 회계 보고까지의 흐름을 자료로 만들어 후배들에게 넘겼다. 2026년 3월에 후배들이 그 자료로 같은 장소에서 이벤트를 열기로 했다.',
      ],
      tags: ['기획', '회계', '약 75명'],
    },
    hackathon: {
      title: 'PR TIMES 해커톤',
      period: '2025년 8월 (3일간)',
      org: 'PR TIMES 주최 / 4인 팀',
      paragraphs: [
        'PR TIMES 주최 해커톤에서 보도자료를 AI로 첨삭하는 웹 앱을 4명이 만들었다.',
        '나는 백엔드를 맡아, 프런트엔드에서 받은 글을 AI API에 넘기고 결과를 돌려주는 API를 구현했다.',
        '3일 동안 4명이 동시에 코드를 쓰면 충돌이 나기 쉬워서, 브랜치를 나눠 개발하고 풀 리퀘스트로 리뷰한 뒤 머지하는 방식으로 했다.',
      ],
      tags: ['팀 개발', '생성형 AI', 'Git 운용'],
    },
    tutor: {
      title: '학원 강사',
      period: '약 1년',
      paragraphs: [
        '초등학생부터 고등학생까지 수학·영어·과학을 가르쳤다.',
        '처음에는 설명이 잘 전달되지 않아서 ‘결론→이유→구체적인 예’ 순서로 말하도록 하고, 판서와 메모 쓰는 방식도 바꿨다.',
      ],
      tags: ['수학', '영어', '과학'],
    },
    dj: {
      title: 'DJ 동아리',
      period: '1년',
      paragraph: '동아리 이벤트에서 DJ를 했다. 플로어 반응을 보고 다음 곡을 정했다.',
    },
  },
  education: {
    school: '와세다대학교',
    department: '교육학부 수학과',
  },
};

const experience: Record<Locale, ExperienceDict> = { ja, en, zh, ko };
export default experience;
