export interface BlogCategory {
  slug: string;
  title: string;
  description: string;
}

export interface BlogArticle {
  slug: string;
  title: string;
  summary: string;
  category: string;
  publishedAt: string;
  readMinutes: number;
  tags: string[];
  coverImage?: string;
  coverAlt?: string;
  sections: Array<{ heading: string; paragraphs: string[] }>;
}

export const SITE = {
  name: "Ghali's World",
  eyebrow: 'PLAY, TEST, LEARN',
  heroTitle: 'Play is a way to learn.',
  introduction: 'Ideas for playful learning, small experiments, and games that invite another try.',
  ecosystemUrl: 'https://github.com/simoouahbiGHALINOA/HYPERSCALE-ecosystem',
};

export const CATEGORIES: BlogCategory[] = [
  { slug: 'playful-learning', title: 'Playful learning', description: 'Design ideas for activities and games where curiosity matters more than getting everything right.' },
];

export const ARTICLES: BlogArticle[] = [
  {
    slug: 'one-rule-is-enough-to-start-a-game',
    title: 'One rule is enough to start a game',
    summary: 'A practical way to turn a familiar activity into a playable first version, then improve it through testing.',
    category: 'playful-learning',
    publishedAt: '2026-11-30',
    readMinutes: 4,
    tags: ['game design', 'learning', 'iteration'],
    sections: [
      {
        heading: 'Choose one action and one goal',
        paragraphs: [
          'A first game concept does not need a large world, a long story, or a list of special powers. Pick one action a player can take and one result they are trying to reach. For example, a player might move a token across a small board while avoiding one changing obstacle.',
          'Write the rule in a sentence that someone can understand before they play. If the sentence needs many exceptions, simplify it. A small rule makes it easier to find out whether the central action is enjoyable.',
        ],
      },
      {
        heading: 'Test with a paper version',
        paragraphs: [
          'Use coins, scraps of paper, or marks on a page to represent the game. A paper prototype makes changes inexpensive: move a goal, adjust a turn, or remove a rule while the idea is still easy to reshape.',
          'Watch where a player pauses or asks what to do next. That moment may signal unclear instructions, not a lack of skill. Ask what they expected to happen, then decide whether the game should teach that expectation or change the rule.',
        ],
      },
      {
        heading: 'Improve one thing at a time',
        paragraphs: [
          'After a round, change one element and play again. If several rules change together, it becomes difficult to tell which change helped. Keep a short note of what changed and what the player noticed.',
          'A successful first version is not a finished game. It is a clear experiment that reveals what is worth building next.',
        ],
      },
    ],
  },
];
