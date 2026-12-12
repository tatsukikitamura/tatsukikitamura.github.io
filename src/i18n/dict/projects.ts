import type { Locale } from '../config';
import type { Project } from '../../types';

// Project list page (/projects). `link` is locale-less; the page wraps it with localizePath().
const ja = {
  title: 'Projects - 北村健紀の制作物',
  description:
    '北村健紀（Tatsuki Kitamura）のプロジェクト一覧。Yamatomo（登山コミュニティアプリ）、MBTI × 生成AI、ノー遅延乗り換え、AtCoder などの開発実績。',
  heading: 'Projects',
  subtitle: '開発したプロジェクト',
  viewAllOnGitHub: 'View all on GitHub',
  projects: [
    {
      id: 'math',
      title: 'Burgers 方程式の進行波解の安定性（卒業研究）',
      description:
        '卒業研究で粘性 Burgers 方程式の進行波解の安定性を扱っているので、卒業論文・講義ノート・参考文献の解説を一つのサイトにまとめた。卒業論文の定理・命題は Lean 4 で証明している。',
      period: '2026年5月〜現在（個人開発・卒業研究）',
      tags: ['TypeScript', 'Vite', 'KaTeX', 'markdown-it'],
      featured: true,
      link: '/projects/math',
    },
    {
      id: 'yamatomo',
      title: 'Yamatomo（登山コミュニティアプリ）',
      description:
        '登山者向けのコミュニティアプリをチームで開発している。iOS版（SwiftUI）とWeb版（React）を、同じ Firebase のバックエンドにつないでいる。',
      period: '2026年4月〜現在（チーム開発）',
      tags: ['SwiftUI', 'React', 'TypeScript', 'Firebase', 'OpenAI API'],
      featured: true,
      link: '/projects/yamatomo',
    },
    {
      id: 'atcoder',
      title: 'AtCoder（競技プログラミング）',
      description:
        'Python と C++ で参加している。Algorithm 部門は茶色、Heuristic 部門は青色（最高レート1603）で、AHC で78位を取った。',
      period: '2024年4月〜現在',
      tags: ['Python', 'C++', 'アルゴリズム'],
      featured: true,
      link: '/projects/atcoder',
    },
    {
      id: 'mbti-app',
      title: 'MBTI × 生成AI体験アプリ',
      description:
        'AI が生成する物語の中で選択肢を選んでいく「物語モード」の MBTI 診断を作った。Rails で作り、企画から公開まで一人で担当した。',
      period: '2024年6月〜2024年8月（3ヵ月）',
      tags: ['Ruby on Rails', 'OpenAI API', 'Redis', 'Heroku'],
      featured: true,
      link: '/projects/mbti-app',
    },
    {
      id: 'opendata',
      title: 'ノー遅延乗り換え（Open Data Challenge 2025）',
      description:
        '数ヶ月分の運行データから路線・時間帯ごとの遅延の傾向を出し、ルートごとに遅延リスクを表示する乗換案内。公共交通オープンデータチャレンジ2025に出品した。',
      period: '2025年10月〜現在（個人開発）',
      tags: ['Python (FastAPI)', 'Vite + Vanilla JS', 'PostgreSQL', 'OpenAI API'],
      featured: false,
      link: '/projects/opendata',
    },
  ] as Project[],
};

type ProjectsDict = typeof ja;

const en: ProjectsDict = {
  title: 'Projects - Tatsuki Kitamura',
  description:
    'Projects by Tatsuki Kitamura: Yamatomo (hiking community app), MBTI × generative AI, No-Delay Transit, AtCoder and more.',
  heading: 'Projects',
  subtitle: 'Things I have built',
  viewAllOnGitHub: 'View all on GitHub',
  projects: [
    {
      id: 'math',
      title: 'Stability of travelling-wave solutions of the Burgers equation (graduation research)',
      description:
        'My graduation research is on the stability of travelling wave solutions to the viscous Burgers equation, so I put the thesis, lecture notes and commentary on the references on one site. The theorems and propositions in the thesis are proved in Lean 4.',
      period: 'May 2026 — present (solo project / graduation research)',
      tags: ['TypeScript', 'Vite', 'KaTeX', 'markdown-it'],
      featured: true,
      link: '/projects/math',
    },
    {
      id: 'yamatomo',
      title: 'Yamatomo (Hiking community app)',
      description:
        'A community app for hikers that I’m building with a team. The iOS app (SwiftUI) and the web app (React) share the same Firebase backend.',
      period: 'Apr 2026 — present (team project)',
      tags: ['SwiftUI', 'React', 'TypeScript', 'Firebase', 'OpenAI API'],
      featured: true,
      link: '/projects/yamatomo',
    },
    {
      id: 'atcoder',
      title: 'AtCoder (Competitive programming)',
      description:
        'I compete in Python and C++. Algorithm: brown. Heuristic: blue (peak rating 1603), with a 78th place in an AHC.',
      period: 'Apr 2024 — present',
      tags: ['Python', 'C++', 'Algorithms'],
      featured: true,
      link: '/projects/atcoder',
    },
    {
      id: 'mbti-app',
      title: 'MBTI × Generative AI experience app',
      description:
        'An MBTI test with a “story mode” where you make choices inside a story the AI generates. Built with Rails; I did everything from planning to launch on my own.',
      period: 'Jun 2024 — Aug 2024 (3 months)',
      tags: ['Ruby on Rails', 'OpenAI API', 'Redis', 'Heroku'],
      featured: true,
      link: '/projects/mbti-app',
    },
    {
      id: 'opendata',
      title: 'No-Delay Transit (Open Data Challenge 2025)',
      description:
        'A route planner that uses several months of operation data to find delay trends by line and time of day, and shows a delay risk for each route. Entered in the Public Transportation Open Data Challenge 2025.',
      period: 'Oct 2025 — present (solo project)',
      tags: ['Python (FastAPI)', 'Vite + Vanilla JS', 'PostgreSQL', 'OpenAI API'],
      featured: false,
      link: '/projects/opendata',
    },
  ],
};

const zh: ProjectsDict = {
  title: 'Projects - 北村健纪的作品',
  description:
    '北村健纪（Tatsuki Kitamura）的项目列表。Yamatomo（登山社区应用）、MBTI × 生成式 AI、零延误换乘、AtCoder 等开发成果。',
  heading: 'Projects',
  subtitle: '开发过的项目',
  viewAllOnGitHub: '在 GitHub 查看全部',
  projects: [
    {
      id: 'math',
      title: 'Burgers 方程行波解的稳定性（毕业研究）',
      description:
        '毕业研究的课题是粘性 Burgers 方程行波解的稳定性，所以把毕业论文、讲义笔记和参考文献解说整理到了一个网站上。毕业论文中的定理和命题用 Lean 4 证明。',
      period: '2026年5月〜至今（个人开发・毕业研究）',
      tags: ['TypeScript', 'Vite', 'KaTeX', 'markdown-it'],
      featured: true,
      link: '/projects/math',
    },
    {
      id: 'yamatomo',
      title: 'Yamatomo（登山社区应用）',
      description:
        '和团队一起开发的登山者社区应用。iOS 版（SwiftUI）和 Web 版（React）连接同一个 Firebase 后端。',
      period: '2026年4月〜至今（团队开发）',
      tags: ['SwiftUI', 'React', 'TypeScript', 'Firebase', 'OpenAI API'],
      featured: true,
      link: '/projects/yamatomo',
    },
    {
      id: 'atcoder',
      title: 'AtCoder（竞技编程）',
      description:
        '使用 Python 和 C++ 参赛。Algorithm 部门为茶色，Heuristic 部门为蓝色（最高评分 1603），在 AHC 中获得第 78 名。',
      period: '2024年4月〜至今',
      tags: ['Python', 'C++', '算法'],
      featured: true,
      link: '/projects/atcoder',
    },
    {
      id: 'mbti-app',
      title: 'MBTI × 生成式 AI 体验应用',
      description:
        '做了一个带“故事模式”的 MBTI 测试：在 AI 生成的故事中不断做选择。用 Rails 开发，从策划到上线都由我一人完成。',
      period: '2024年6月〜2024年8月（3个月）',
      tags: ['Ruby on Rails', 'OpenAI API', 'Redis', 'Heroku'],
      featured: true,
      link: '/projects/mbti-app',
    },
    {
      id: 'opendata',
      title: '零延误换乘（Open Data Challenge 2025）',
      description:
        '用几个月的运行数据统计各线路、各时段的延误趋势，并为每条路线显示延误风险的换乘查询。参加了公共交通开放数据挑战赛 2025。',
      period: '2025年10月〜至今（个人开发）',
      tags: ['Python (FastAPI)', 'Vite + Vanilla JS', 'PostgreSQL', 'OpenAI API'],
      featured: false,
      link: '/projects/opendata',
    },
  ],
};

const ko: ProjectsDict = {
  title: 'Projects - 키타무라 타츠키의 작품',
  description:
    '키타무라 타츠키(Tatsuki Kitamura)의 프로젝트 목록. Yamatomo(등산 커뮤니티 앱), MBTI × 생성형 AI, 노 지연 환승, AtCoder 등의 개발 실적.',
  heading: 'Projects',
  subtitle: '개발한 프로젝트',
  viewAllOnGitHub: 'GitHub에서 전체 보기',
  projects: [
    {
      id: 'math',
      title: 'Burgers 방정식 진행파 해의 안정성 (졸업 연구)',
      description:
        '졸업 연구 주제가 점성 Burgers 방정식의 진행파 해의 안정성이라서, 졸업 논문·강의 노트·참고 문헌 해설을 한 사이트에 정리했다. 졸업 논문의 정리와 명제는 Lean 4로 증명했다.',
      period: '2026년 5월〜현재 (개인 개발·졸업 연구)',
      tags: ['TypeScript', 'Vite', 'KaTeX', 'markdown-it'],
      featured: true,
      link: '/projects/math',
    },
    {
      id: 'yamatomo',
      title: 'Yamatomo (등산 커뮤니티 앱)',
      description:
        '팀으로 개발하고 있는 등산자 커뮤니티 앱. iOS 앱(SwiftUI)과 웹(React)을 같은 Firebase 백엔드에 연결했다.',
      period: '2026년 4월〜현재 (팀 개발)',
      tags: ['SwiftUI', 'React', 'TypeScript', 'Firebase', 'OpenAI API'],
      featured: true,
      link: '/projects/yamatomo',
    },
    {
      id: 'atcoder',
      title: 'AtCoder (경쟁 프로그래밍)',
      description:
        'Python과 C++로 참가하고 있다. Algorithm 부문은 갈색, Heuristic 부문은 파란색(최고 레이트 1603)이고, AHC에서 78위를 기록했다.',
      period: '2024년 4월〜현재',
      tags: ['Python', 'C++', '알고리즘'],
      featured: true,
      link: '/projects/atcoder',
    },
    {
      id: 'mbti-app',
      title: 'MBTI × 생성형 AI 체험 앱',
      description:
        'AI가 생성하는 이야기 속에서 선택지를 고르는 ‘이야기 모드’의 MBTI 검사를 만들었다. Rails로 만들었고, 기획부터 공개까지 혼자 맡았다.',
      period: '2024년 6월〜2024년 8월 (3개월)',
      tags: ['Ruby on Rails', 'OpenAI API', 'Redis', 'Heroku'],
      featured: true,
      link: '/projects/mbti-app',
    },
    {
      id: 'opendata',
      title: '노 지연 환승 (Open Data Challenge 2025)',
      description:
        '몇 달 치 운행 데이터로 노선·시간대별 지연 경향을 구해 경로마다 지연 위험을 표시하는 환승 안내. 공공교통 오픈데이터 챌린지 2025 출품작.',
      period: '2025년 10월〜현재 (개인 개발)',
      tags: ['Python (FastAPI)', 'Vite + Vanilla JS', 'PostgreSQL', 'OpenAI API'],
      featured: false,
      link: '/projects/opendata',
    },
  ],
};

const projects: Record<Locale, ProjectsDict> = { ja, en, zh, ko };
export default projects;
