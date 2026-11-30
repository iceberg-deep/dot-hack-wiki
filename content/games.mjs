import { section } from './sources.mjs';

export const games = [
  {
    slug: 'original-games', title: 'The original .hack games', category: 'games', era: 'Original series',
    type: 'PlayStation 2 series', aliases: ['IMOQ', 'Infection', 'Mutation', 'Outbreak', 'Quarantine', 'tetralogy'],
    summary: 'Four PlayStation 2 games tell Kite’s story across the first era of The World.',
    facts: [['Platform', 'PlayStation 2'], ['First Japanese release', '2002'], ['Developer', 'CyberConnect2'], ['Story setting', '2010']],
    sections: [
      section('Order of play', 'The English titles are Vol. 1 Infection, Vol. 2 Mutation, Vol. 3 Outbreak, and Vol. 4 Quarantine. They make up a continuous story, so begin with Infection and continue in numerical order. “IMOQ” is fan shorthand for the four English subtitles.'),
      section('Where it begins', 'Kite accepts an invitation to try The World. An unexplained encounter makes an ordinary login the beginning of an investigation. BlackRose becomes one of his first allies.'),
      section('Companion media', 'Each original volume shipped with an episode of Liminality. The anime follows a parallel investigation from outside the game. SIGN was released as part of the same multimedia project and takes place earlier in the fiction.'),
    ],
    related: ['kite', 'blackrose', 'the-world', 'liminality', 'sign', 'starting-guide'],
    sources: ['history', 'series', 'original', 'liminality'],
  },
  {
    slug: 'last-recode', title: '.hack//G.U. Last Recode', category: 'games', era: 'G.U. era', type: 'Remastered collection',
    aliases: ['GU', 'G.U.', 'Steam', 'Last Recode', 'Switch', 'PS4'],
    summary: 'A remastered collection of the G.U. trilogy with a fourth chapter, Reconnection, and the Terminal Disc archive.',
    facts: [['Developer', 'CyberConnect2'], ['First release', '2017'], ['Platforms', 'PC, PS4, Nintendo Switch'], ['Playable volumes', 'Four']],
    sections: [
      section('What’s included', 'The collection contains Rebirth, Reminisce, and Redemption, followed by the newly made Reconnection. The original G.U. games first appeared on PlayStation 2. The remaster was released on PC and PS4 in 2017 and on Nintendo Switch in 2022.'),
      section('How to begin', 'Select Rebirth and follow the volume order. When continuing, follow the next volume’s save conversion prompt if you want to carry your progress forward. Make a separate save before converting so you can still return to your earlier file.'),
      section('Modes and extras', 'The collection includes revised battle pacing, an optional Cheat Mode for story-focused runs, and Retry Mode for eligible battles. The Terminal Disc is a separate extras viewer with story background. Save it until you are ready for details about earlier games.'),
    ],
    related: ['gu-rebirth', 'gu-reminisce', 'gu-redemption', 'gu-reconnection', 'terminal-disc', 'gu-completion', 'epitaph-users', 'gu-avatars'],
    sources: ['lastRecode', 'launch', 'steam', 'walkthrough2', 'completion'],
  },
  {
    slug: 'gu-rebirth', title: '.hack//G.U. Vol. 1 Rebirth', category: 'games', era: 'G.U. era', type: 'Game',
    aliases: ['Vol 1', 'G.U. 1', 'GU Rebirth', 'Saitan'],
    summary: 'G.U. opens with Haseo searching The World R:2 for the rumored player killer called Tri-Edge.',
    facts: [['Series position', 'First G.U. volume'], ['Original platform', 'PlayStation 2'], ['Japanese release', '2006'], ['Story setting', '2017']],
    sections: [
      section('Opening premise', 'Haseo returns to a rebuilt version of The World looking for Tri-Edge. The opening establishes his reputation as a hunter of player killers and introduces new allies who see a different side of him.'),
      section('What the first volume teaches', 'Rebirth introduces Area Words, party invitations, the quest counter, and combat systems in stages. Read the desktop and check the Quest Shop between story trips. Later volumes assume you already know how those screens fit together.'),
      section('Edition differences', 'The remaster collects the volumes under one menu. Bandai Namco notes that the original volume intro videos can be viewed via the Media Player on the in-game desktop in Last Recode.'),
    ],
    spoiler: {
      warning: 'Reveals events from the opening of Rebirth.',
      paragraphs: ['At the cathedral, Haseo confronts the figure he believes is Tri-Edge. The encounter ends in a Data Drain that resets him to level 1. His early trips establish the rhythm of rebuilding his abilities while investigating what happened to Shino.'],
    },
    related: ['last-recode', 'haseo', 'the-world-r2', 'gu-desktop', 'gu-play-tips', 'gu-reminisce', 'aida', 'tri-edge', 'mac-anu', 'lost-ones'],
    sources: ['rebirth', 'manual', 'walkthrough', 'lastRecode'],
  },
  {
    slug: 'gu-reminisce', title: '.hack//G.U. Vol. 2 Reminisce', category: 'games', era: 'G.U. era', type: 'Game',
    aliases: ['Vol 2', 'G.U. 2', 'GU Reminisce', 'Kimi Omou Koe'],
    summary: 'The second G.U. volume carries Haseo’s story into a wider set of areas, systems, and challenges.',
    facts: [['Series position', 'Second G.U. volume'], ['Original platform', 'PlayStation 2'], ['Japanese release', '2006']],
    sections: [
      section('When to play', 'Finish Rebirth before starting Reminisce. Use a completed save when the game offers conversion if you want to continue the same playthrough. This is the middle of the original trilogy.'),
      section('Returning to The World', 'Revisit the desktop when a story sequence ends. Invitations, event clues, and side activities can arrive through different screens. If working toward completion, keep a separate save for this volume.'),
    ],
    related: ['gu-rebirth', 'gu-redemption', 'last-recode', 'gu-desktop', 'gu-completion', 'aida', 'tri-edge', 'lost-ones'],
    sources: ['history', 'reminisce', 'walkthrough2', 'completion'],
  },
  {
    slug: 'gu-redemption', title: '.hack//G.U. Vol. 3 Redemption', category: 'games', era: 'G.U. era', type: 'Game',
    aliases: ['Vol 3', 'G.U. 3', 'GU Redemption', 'Aruku Youna Hayasa de'],
    summary: 'Redemption is the final installment of the original PlayStation 2 G.U. trilogy.',
    facts: [['Series position', 'Third G.U. volume'], ['Original platform', 'PlayStation 2'], ['Japanese release', '2007']],
    sections: [
      section('When to play', 'Play Redemption after Reminisce. A converted save carries your playthrough into the trilogy’s last volume. On Last Recode, Reconnection continues after this chapter.'),
      section('Before moving on', 'The completion guide distinguishes the volume’s story ending from optional content. Keep your completed file and a separate backup so you can revisit side activities or review the ending at your own pace.'),
    ],
    related: ['gu-reminisce', 'gu-reconnection', 'last-recode', 'terminal-disc', 'gu-completion', 'aida', 'tri-edge'],
    sources: ['history', 'redemption', 'walkthrough3', 'launch'],
  },
  {
    slug: 'gu-reconnection', title: '.hack//G.U. Vol. 4 Reconnection', category: 'games', era: 'G.U. era', type: 'Epilogue',
    aliases: ['Vol 4', 'G.U. 4', 'GU Reconnection', 'Aruiwa Sekai wo Tsumugu Hebitachi no Miru Yume'],
    summary: 'The fourth volume is an epilogue created for Last Recode.',
    facts: [['Series position', 'G.U. epilogue'], ['First release', '2017'], ['Included in', 'Last Recode']],
    sections: [
      section('When to play', 'Finish Redemption before starting Reconnection. Bandai Namco introduced it as a new chapter when Last Recode launched in 2017. Its premise assumes familiarity with the original trilogy’s events.'),
      section('What to check next', 'Keep your last trilogy save if you want to go back for optional content. Reconnection has its own progression, and a separate walkthrough is available for readers ready to see the epilogue.'),
    ],
    spoiler: {
      warning: 'Reveals the setting of the epilogue after Redemption.',
      paragraphs: ['Haseo logs in again ahead of The World’s scheduled shutdown. The pending closure makes this a return to familiar places with a limited time left in the setting.'],
    },
    related: ['gu-redemption', 'last-recode', 'gu-completion'],
    sources: ['launch', 'steam', 'walkthrough4'],
  },
  {
    slug: 'link', title: '.hack//Link', category: 'games', era: 'Later releases', type: 'PSP game',
    aliases: ['Tokio Kuryuu', 'The World R:X', 'R:X', 'Twilight Knights'],
    summary: 'A Japan-released PSP game centered on Tokio Kuryuu and a version of The World called R:X.',
    facts: [['Platform', 'PlayStation Portable'], ['Japanese release', '2010'], ['Main character', 'Tokio Kuryuu']],
    sections: [
      section('Where it fits', 'Link belongs to what Bandai Namco calls the third season of the franchise. It brings together figures from across .hack, so familiarity with the original games and G.U. gives returning appearances more context.'),
      section('Game and manga', 'The official release history lists the Link manga beginning in 2009 and the PSP game launching in March 2010. Use the medium when specifying which Link story you are discussing or sourcing.'),
    ],
    related: ['the-world', 'original-games', 'last-recode', 'quantum', 'starting-guide'],
    sources: ['series', 'history'],
  },
  {
    slug: 'fragment', title: '.hack//frägment', category: 'games', era: 'Original series', type: 'PS2 game',
    aliases: ['fragment', 'online', 'PlayStation 2'],
    summary: 'A 2005 PlayStation 2 spin-off that brought online multiplayer to the franchise.',
    facts: [['Platform', 'PlayStation 2'], ['Japanese release', 'November 2005'], ['Japanese title', '.hack//fragment']],
    sections: [
      section('Place in the series', 'Bandai Namco lists frägment near the end of the release chronology for the first season. It drew on the fictional setting for an actual network-play release, distinct from the installments numbered 1 through 4.'),
      section('Reading older instructions', 'Keep platform and service-era details in mind when following a reference for this title. A description of the original online service and instructions for a present-day fan-run server refer to different setups.'),
    ],
    related: ['original-games', 'the-world', 'starting-guide'],
    sources: ['history', 'original'],
  },
  {
    slug: 'zero', title: '.hack//Z.E.R.O.', category: 'games', era: 'New projects', type: 'Announced game',
    aliases: ['hack zero 2026', 'hackzero', 'Z E R O', 'CyberConnect2 30th anniversary'],
    summary: 'A new original RPG that CyberConnect2 announced for its 30th anniversary.',
    facts: [['Announced', 'February 16, 2026'], ['Developer and publisher', 'CyberConnect2'], ['Announcement category', 'New console game project']],
    sections: [
      section('What was announced', 'CyberConnect2 announced the project as a self-published release and described it as a new entry that brings back the franchise’s interplay between a fantasy game and the real world. The announcement credits violinist Tarō Hakase for the music.'),
      section('Similar title', 'The franchise release history separately lists a novel titled .hack//ZERO in 2003. The new game’s official styling includes periods between the letters.'),
    ],
    related: ['starting-guide', 'original-games', 'the-world'],
    sources: ['zero', 'expo', 'history'],
  },
];
