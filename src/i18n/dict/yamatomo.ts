import type { Locale } from '../config';

// Project detail page: /projects/yamatomo
// `overviewHtml` contains inline <strong> markup and is rendered with set:html.
const ja = {
  title: 'Yamatomo - 登山コミュニティアプリ',
  description:
    '北村健紀が開発する登山コミュニティアプリ「Yamatomo」。iOSアプリ（SwiftUI + Firebase）とWeb版（React + Firebase）を並行開発。',
  badge: '登山コミュニティアプリ',
  period: '2026年4月〜現在（チーム開発）',
  frameTitle: 'Yamatomo Web版（ライブサイト）',
  overviewHtml:
    '登山者向けのコミュニティアプリ。<strong>iOSアプリ（SwiftUI + Firebase）</strong>と<strong>Web版（React + Firebase）</strong>を並行して開発していて、どちらからでも同じ機能を使えるように同じバックエンドにつないでいる。機能はコミュニティ、チャット、山マップ、ベースキャンプ（山ごとの固定チャンネル）など。',
  stack: {
    ios: 'iOSアプリ',
    web: 'Web版',
  },
  features: {
    heading: '主な機能',
    items: [
      {
        title: 'コミュニティ',
        body: '趣味・目的別のコミュニティを作成・参加。AIによるコミュニティ自動生成にも対応。',
      },
      {
        title: '山マップ',
        body: '山を地図上から検索し、詳細・天気・写真アルバムを閲覧できる。',
      },
      {
        title: 'ベースキャンプ',
        body: '山ごとに用意された固定チャンネルで、その山に関心のある人と情報交換できる。',
      },
      {
        title: 'チャット / DM',
        body: 'DM・グループ・コミュニティ・ベースキャンプを共通基盤で実装。@メンションや返信スワイプも対応。',
      },
    ],
  },
  role: {
    heading: '役割',
    body: 'チーム開発で、iOSアプリとWeb版の機能実装を担当している。iOS と Web で動きをそろえるために、Firestore のデータ設計と共通仕様の整理にも関わっている。',
  },
  officialSite: '公式サイト',
};

type YamatomoDict = typeof ja;

const en: YamatomoDict = {
  title: 'Yamatomo - Hiking community app',
  description:
    'Yamatomo, a hiking community app built by Tatsuki Kitamura: an iOS app (SwiftUI + Firebase) and a web version (React + Firebase) developed in parallel.',
  badge: 'Hiking community app',
  period: 'Apr 2026 — present (team project)',
  frameTitle: 'Yamatomo web version (live site)',
  overviewHtml:
    'A community app for hikers. I’m building the <strong>iOS app (SwiftUI + Firebase)</strong> and the <strong>web app (React + Firebase)</strong> in parallel, and both connect to the same backend so every feature works on either. Features include communities, chat, a mountain map and Base Camp (a fixed channel for each mountain).',
  stack: {
    ios: 'iOS app',
    web: 'Web version',
  },
  features: {
    heading: 'Key features',
    items: [
      {
        title: 'Communities',
        body: 'Create and join communities by interest or purpose. Communities can also be generated automatically by AI.',
      },
      {
        title: 'Mountain map',
        body: 'Search for mountains on a map and browse details, weather and photo albums.',
      },
      {
        title: 'Base camps',
        body: 'A fixed channel for every mountain, where people interested in it can exchange information.',
      },
      {
        title: 'Chat / DM',
        body: 'DMs, groups, communities and base camps are all built on a shared foundation, with @mentions and swipe-to-reply.',
      },
    ],
  },
  role: {
    heading: 'My role',
    body: 'I implement features in the iOS and web apps as part of the team. To keep the two behaving the same, I also work on the Firestore data design and the shared spec.',
  },
  officialSite: 'Official site',
};

const zh: YamatomoDict = {
  title: 'Yamatomo - 登山社区应用',
  description:
    '北村健纪参与开发的登山社区应用「Yamatomo」。iOS 应用（SwiftUI + Firebase）与 Web 版（React + Firebase）并行开发。',
  badge: '登山社区应用',
  period: '2026年4月〜至今（团队开发）',
  frameTitle: 'Yamatomo Web 版（在线站点）',
  overviewHtml:
    '面向登山者的社区应用。<strong>iOS 应用（SwiftUI + Firebase）</strong>和<strong>Web 版（React + Firebase）</strong>并行开发，两者连接同一个后端，所以在哪一端都能使用相同的功能。功能包括社区、聊天、山地地图和 Base Camp（每座山的固定频道）等。',
  stack: {
    ios: 'iOS 应用',
    web: 'Web 版',
  },
  features: {
    heading: '主要功能',
    items: [
      {
        title: '社区',
        body: '按兴趣、目的创建或加入社区。也支持由 AI 自动生成社区。',
      },
      {
        title: '山地地图',
        body: '在地图上搜索山峰，查看详情、天气和照片相册。',
      },
      {
        title: '大本营',
        body: '每座山都有专属的固定频道，可与关注这座山的人交换信息。',
      },
      {
        title: '聊天 / 私信',
        body: '私信、群组、社区、大本营基于同一套基础实现。支持 @提及和滑动回复。',
      },
    ],
  },
  role: {
    heading: '职责',
    body: '在团队中负责 iOS 应用和 Web 版的功能实现。为了让两端的行为保持一致，也参与 Firestore 的数据设计和共通规格的整理。',
  },
  officialSite: '官方网站',
};

const ko: YamatomoDict = {
  title: 'Yamatomo - 등산 커뮤니티 앱',
  description:
    '키타무라 타츠키가 개발하는 등산 커뮤니티 앱 「Yamatomo」. iOS 앱(SwiftUI + Firebase)과 웹 버전(React + Firebase)을 병행 개발.',
  badge: '등산 커뮤니티 앱',
  period: '2026년 4월〜현재 (팀 개발)',
  frameTitle: 'Yamatomo 웹 버전 (라이브 사이트)',
  overviewHtml:
    '등산자를 위한 커뮤니티 앱. <strong>iOS 앱(SwiftUI + Firebase)</strong>과 <strong>웹(React + Firebase)</strong>을 병행 개발하고 있으며, 어느 쪽에서든 같은 기능을 쓸 수 있도록 같은 백엔드에 연결했다. 커뮤니티, 채팅, 산 지도, 베이스캠프(산마다 있는 고정 채널) 등의 기능이 있다.',
  stack: {
    ios: 'iOS 앱',
    web: '웹 버전',
  },
  features: {
    heading: '주요 기능',
    items: [
      {
        title: '커뮤니티',
        body: '취미·목적별 커뮤니티를 만들고 참여. AI를 통한 커뮤니티 자동 생성도 지원.',
      },
      {
        title: '산 지도',
        body: '지도에서 산을 검색하고 상세 정보·날씨·사진 앨범을 볼 수 있다.',
      },
      {
        title: '베이스캠프',
        body: '산마다 마련된 고정 채널에서 그 산에 관심 있는 사람들과 정보를 교환할 수 있다.',
      },
      {
        title: '채팅 / DM',
        body: 'DM·그룹·커뮤니티·베이스캠프를 공통 기반으로 구현. @멘션과 스와이프 답장도 지원.',
      },
    ],
  },
  role: {
    heading: '역할',
    body: '팀에서 iOS 앱과 웹의 기능 구현을 맡고 있다. iOS와 웹의 동작을 맞추기 위해 Firestore 데이터 설계와 공통 사양 정리에도 참여하고 있다.',
  },
  officialSite: '공식 사이트',
};

const yamatomo: Record<Locale, YamatomoDict> = { ja, en, zh, ko };
export default yamatomo;
