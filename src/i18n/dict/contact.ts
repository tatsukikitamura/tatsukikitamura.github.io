import type { Locale } from '../config';

const ja = {
  title: 'Contact - お問い合わせ',
  description:
    '北村健紀（Tatsuki Kitamura）への連絡先。Instagram の DM・メール・GitHub から連絡できます。',
  heading: 'Contact',
  lead: '連絡は Instagram の DM かメールでお願いします。',
  instagram: 'Instagram',
  mail: 'メール',
  github: 'GitHub',
};

type ContactDict = typeof ja;

const en: ContactDict = {
  title: 'Contact - Get in touch',
  description: 'How to reach Tatsuki Kitamura: Instagram DM, email or GitHub.',
  heading: 'Contact',
  lead: 'Please get in touch by Instagram DM or email.',
  instagram: 'Instagram',
  mail: 'Email',
  github: 'GitHub',
};

const zh: ContactDict = {
  title: 'Contact - 联系方式',
  description: '北村健纪（Tatsuki Kitamura）的联系方式：Instagram 私信、邮件或 GitHub。',
  heading: '联系方式',
  lead: '请通过 Instagram 私信或邮件联系。',
  instagram: 'Instagram',
  mail: '邮件',
  github: 'GitHub',
};

const ko: ContactDict = {
  title: 'Contact - 연락처',
  description: '키타무라 타츠키(Tatsuki Kitamura) 연락처: Instagram DM, 이메일, GitHub.',
  heading: '연락처',
  lead: '연락은 Instagram DM이나 이메일로 부탁드립니다.',
  instagram: 'Instagram',
  mail: '이메일',
  github: 'GitHub',
};

const contact: Record<Locale, ContactDict> = { ja, en, zh, ko };
export default contact;
