import { section } from './sources.mjs';

export const media = [
  {
    slug: 'sign', title: '.hack//SIGN', category: 'media', era: 'Original series', type: 'TV anime',
    aliases: ['Dot Hack Sign', '2002 anime', 'Tsukasa'],
    summary: 'The 2002 anime follows Tsukasa, a player who finds that logging out of The World is impossible.',
    facts: [['Original Japanese broadcast', '2002'], ['Format', 'TV anime'], ['Music', 'Yuki Kajiura']],
    sections: [
      section('The setup', 'Tsukasa becomes the focus of an investigation by other players, some concerned and some suspicious. The series follows both the game’s mystery and the relationships the players form while trying to understand it.'),
      section('Where to place it', 'SIGN is a natural anime-first entry point and precedes the main original games in the fiction. The official history counts 26 broadcast episodes. Some listings include additional material, so use episode titles as well as numbers when comparing editions.'),
    ],
    related: ['tsukasa', 'the-world', 'world-origins', 'original-games', 'liminality', 'starting-guide'],
    sources: ['history', 'sign', 'storyYears'],
  },
  {
    slug: 'liminality', title: '.hack//Liminality', category: 'media', era: 'Original series', type: 'OVA',
    aliases: ['Liminality OVA', 'Mai Minase', 'Junichiro Tokuoka'],
    summary: 'Four anime episodes depict an investigation outside The World alongside the original games.',
    facts: [['Format', 'Original video animation'], ['Episodes', 'Four'], ['Original distribution', 'Bundled with the PS2 games']],
    sections: [
      section('A view from the real world', 'Liminality follows former CC Corp staffer Junichiro Tokuoka and young people affected by The World. Its characters investigate from outside the game while Kite’s adventures take place inside it.'),
      section('How to watch', 'The discs shipped one episode at a time with the original games. Follow the episode order, or pair each episode with its corresponding game volume if you want to mirror the original release format.'),
    ],
    related: ['original-games', 'sign', 'world-origins', 'the-world', 'starting-guide'],
    sources: ['history', 'liminality', 'storyYears'],
  },
  {
    slug: 'ai-buster', title: '.hack//AI buster', category: 'media', era: 'Original series', type: 'Novels',
    aliases: ['AI Buster', 'Albireo', 'Lycoris'],
    summary: 'A two-volume novel series from the first phase of the .hack project.',
    facts: [['Author', 'Tatsuya Hamazaki'], ['First Japanese publication', '2002'], ['Volumes', 'Two']],
    sections: [
      section('Place in the project', 'AI buster began publication in the same year that SIGN aired and the first game launched in Japan. It gives another route into the original era, focused on a different set of players and encounters.'),
      section('How to place it', 'The publisher’s in-universe chronology puts AI buster’s starting point before SIGN. Its books were published after the television anime had already begun. This is one reason a release-order list differs from a story-order list.'),
    ],
    related: ['sign', 'the-world', 'original-games', 'another-birth'],
    sources: ['history', 'storyYears'],
  },
  {
    slug: 'another-birth', title: '.hack//Another Birth', category: 'media', era: 'Original series', type: 'Novels',
    aliases: ['Another Birth novels', 'BlackRose novels', 'Mou Hitotsu no Tanjou'],
    summary: 'Four novels retell the original PS2 series through BlackRose’s perspective.',
    facts: [['First Japanese publication', '2004'], ['Volumes', 'Four'], ['Viewpoint', 'BlackRose']],
    sections: [
      section('What the novels cover', 'Another Birth parallels the four numbered PS2 games and gives more time to BlackRose’s perspective. Each installment revisits an arc that game players know from Kite’s side.'),
      section('Choosing a reading order', 'Follow the corresponding game volumes if you prefer to discover events in the games first, then use the books for an alternate viewpoint. CyberConnect2’s later Kite-centered novelization is a separate project.'),
    ],
    related: ['blackrose', 'kite', 'original-games', 'ai-buster'],
    sources: ['history', 'novel', 'original'],
  },
  {
    slug: 'roots', title: '.hack//Roots', category: 'media', era: 'G.U. era', type: 'TV anime',
    aliases: ['Dot Hack Roots', '2006 anime', 'Twilight Brigade'],
    summary: 'An anime about Haseo’s early days in The World R:2 and the guild he joins.',
    facts: [['Original Japanese broadcast', '2006'], ['Episodes', '26'], ['Setting', 'The World R:2']],
    sections: [
      section('The early G.U. era', 'Roots spends time on Haseo’s first relationships and on the way players perceive the Twilight Brigade. Ovan and Shino are part of the guild storyline.'),
      section('How it relates to Rebirth', 'The anime provides backstory for much of the time that Rebirth covers with an opening and a jump ahead. Rebirth introduces its own premise. You can start with the game and return to the anime if you want to follow the guild in more detail.'),
    ],
    related: ['gu-rebirth', 'haseo', 'shino', 'ovan', 'twilight-brigade'],
    sources: ['history', 'roots', 'rebirth'],
  },
  {
    slug: 'terminal-disc', title: 'Terminal Disc', category: 'media', era: 'G.U. era', type: 'In-game video archive',
    aliases: ['Terminal Disk', 'Terminal Disc Reports', 'Last Recode bonus features'],
    summary: 'A bonus video archive included in Last Recode that provides context for preceding .hack titles.',
    facts: [['Included in', 'Last Recode'], ['Format', 'Video reports'], ['Spoiler advice', 'View after the original games and G.U. trilogy']],
    sections: [
      section('Where to find it', 'Choose the Terminal Disc from the collection’s main menu. It provides background separate from the ordinary email, forum, and news screens used while playing a volume.'),
      section('When to watch', 'The reports discuss previous events and can help you connect the first era with G.U. If you want to encounter those revelations in the games, return to the archive after finishing both sets.'),
    ],
    related: ['last-recode', 'original-games', 'gu-desktop', 'gu-redemption', 'epitaph-users', 'gu-avatars'],
    sources: ['lastRecode', 'storyYears', 'completion'],
  },
  {
    slug: 'online-jack', title: 'Online Jack', category: 'media', era: 'G.U. era', type: 'In-game program',
    aliases: ['OnlineJack', 'G.U. news', 'in-game TV'],
    summary: 'A fictional video program available through G.U.’s desktop media.',
    facts: [['Appears in', 'G.U. games'], ['Where to check', 'Desktop media and news']],
    sections: [
      section('What it adds', 'Online Jack is part of G.U.’s presentation of the world outside Haseo’s immediate play session. It is told through an in-universe program, so the investigators and presenters have their own viewpoints.'),
      section('How to watch in sequence', 'Watch episodes as they become available across the volumes and check the desktop again after major milestones. External episode lists are useful for finding gaps, but often summarize the investigation.'),
    ],
    related: ['gu-desktop', 'gu-rebirth', 'last-recode', 'terminal-disc'],
    sources: ['archive', 'onlineJack', 'completion'],
  },
  {
    slug: 'trilogy-film', title: '.hack//G.U. TRILOGY', category: 'media', era: 'G.U. era', type: 'CG film',
    aliases: ['GU Trilogy movie', 'Trilogy OVA', 'G.U. film'],
    summary: 'A computer-animated film adaptation of the original G.U. trilogy.',
    facts: [['Format', 'CG animated film'], ['Japanese theatrical run began', '2007'], ['Japanese home video', '2008']],
    sections: [
      section('How to place the film', 'The film adapts three PlayStation 2 games into one feature with an emphasis on a smaller set of characters and events. Watch after Redemption if the games are your first encounter with the story.'),
      section('Release dates', 'Bandai Namco announced screenings in Tokyo beginning in December 2007. The company’s release history groups the home-video edition with its March 2008 releases.'),
    ],
    related: ['last-recode', 'gu-rebirth', 'gu-redemption', 'roots'],
    sources: ['history', 'storyYears'],
  },
  {
    slug: 'quantum', title: '.hack//Quantum', category: 'media', era: 'Later releases', type: 'OVA',
    aliases: ['Quantum OVA', 'Walking Party'],
    summary: 'A three-part anime from the later phase of the franchise, with companion novels and manga.',
    facts: [['Format', 'Original video animation'], ['Japanese release', '2011'], ['Episodes', 'Three']],
    sections: [
      section('The release', 'Bandai Namco’s chronology lists Walking Party as the first of three anime volumes, beginning in January 2011. Quantum followed the PSP release of Link in the franchise’s third phase.'),
      section('Companion material', 'The official chronology separately lists a Quantum novel and the manga Quantum+ and Quantum I (introduction). Specify the medium when comparing summaries or references under the Quantum name.'),
    ],
    related: ['link', 'the-world', 'starting-guide'],
    sources: ['history'],
  },
];
