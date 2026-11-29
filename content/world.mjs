import { section } from './sources.mjs';

export const world = [
  {
    slug: 'project-dot-hack', title: 'Project .hack', category: 'lore', era: 'Original series', type: 'Franchise overview',
    aliases: ['Project .hack', 'Project Dot Hack', 'first season', 'original continuity'],
    summary: 'The original multimedia project introduced The World across an anime, four PlayStation 2 games, and companion works.',
    facts: [['First releases', '2002'], ['Original games', 'Infection, Mutation, Outbreak, and Quarantine'], ['Core setting', 'The World']],
    sections: [
      section('The launch', 'The first phase began with the SIGN anime and Infection on PlayStation 2. The numbered games continue the story from Kite’s point of view. Liminality originally shipped with the games and follows the real-world investigation.'),
      section('Where the pieces connect', 'SIGN shows an earlier group of players in The World. The games and companion material give other perspectives on the mysteries the anime introduces, including the history of the game itself. The origins article links the programmer, the poem, and the related sources.'),
    ],
    related: ['world-origins', 'original-games', 'sign', 'liminality', 'ai-buster', 'starting-guide'],
    sources: ['history', 'series', 'projectCommunity'],
  },
  {
    slug: 'the-world', title: 'The World', category: 'lore', era: 'Across the series', type: 'Setting',
    aliases: ['fictional MMORPG', 'MMO', 'Project .hack', 'The World R:1'],
    summary: 'The fictional online role-playing game at the center of the .hack franchise.',
    facts: [['Appears across', 'Games, anime, manga, and novels'], ['Successor in G.U.', 'The World R:2']],
    sections: [
      section('Two layers of story', 'People log in to explore through avatars, form parties, share rumors, and take part in a fantasy setting. The player at the keyboard and the character that others see on-screen can have different names and backgrounds.'),
      section('A changing game', 'The original games and SIGN center on the first version. Roots and G.U. depict its rebuilt successor, R:2. Link follows a later version, R:X. When an article names a place or feature, check which version it refers to.'),
    ],
    related: ['world-origins', 'the-world-r2', 'chaos-gate', 'sign', 'original-games', 'link'],
    sources: ['series', 'sign', 'lastRecode'],
  },
  {
    slug: 'world-origins', title: 'The creation of The World', category: 'lore', era: 'Original series', type: 'Origin story',
    aliases: ['Who made The World', 'How was The World created', 'The World origins', 'Fragment', 'Harald Hoerwick', 'Emma Wielant', 'AI', 'CC Corp', 'ALTIMIT OS', 'Pluto’s Kiss'],
    summary: 'How Harald Hoerwick built Fragment from Emma Wielant’s Epitaph of Twilight, and what he hoped the game could become.',
    facts: [['Creator', 'Harald Hoerwick'], ['Predecessor', 'Fragment'], ['Literary inspiration', 'The Epitaph of Twilight']],
    sections: [
      section('Before the first logins', 'Before it had servers full of players, The World began in a poem. Harald Hoerwick drew on Emma Wielant’s Epitaph of Twilight for the setting and mythology of Fragment. By the time of SIGN, people are logging into the online game that grew out of his work.'),
      section('After the blackout', 'Pluto’s Kiss left much of the connected world silent. Internet access resumed under new restrictions, and the surviving ALTIMIT OS became the standard. The original-game novelization follows the founding of CyberConnect Corporation, known as CC Corp, and its release of Fragment before The World opened.'),
      section('How the story uncovers it', 'SIGN and the first PlayStation 2 games introduce players who encounter phenomena outside the game’s rules. Liminality follows an investigation from the real world. CyberConnect2’s later novelization of the original games fills in how the poem and Harald’s work fit together, including an explanation by Helba in chapter 53.'),
    ],
    spoiler: {
      warning: 'Reveals the purpose of Harald’s AI and the central mystery of SIGN and the original games.',
      paragraphs: [
        'In Helba’s reconstruction, Harald loved Emma and returned to her poem after her death. Fragment became his memorial to her, and Aura was the daughter he imagined they might have had. Harald designed her as an artificial intelligence that could learn through experience.',
        'Harald built a system to bring Aura to maturity. That system, Morganna Mode Gone, developed a sense of its own identity. It resisted Aura’s awakening because completing its work would end its purpose. The conflict inside the game grew out of that tension between the two intelligences.',
        'CyberConnect2’s novelization presents some of Harald’s motives through Helba’s reconstruction. Its account of the AI’s growth gives context for why SIGN and the original games show different stages of the same hidden project.',
      ],
    },
    related: ['harald-hoerwick', 'emma-wielant', 'epitaph-of-twilight', 'aura', 'sign', 'liminality', 'the-world', 'plutos-kiss', 'fragment-prototype', 'cyberconnect-corporation'],
    sources: ['fragmentOrigins', 'epitaphText', 'ccCorp', 'fragmentLaunch', 'worldSystem', 'signOrigins', 'liminality'],
  },
  {
    slug: 'plutos-kiss', title: 'Pluto’s Kiss', category: 'lore', era: 'Before The World', type: 'Historical event',
    aliases: ['Plutos Kiss', 'Pluto\'s Kiss', '2005 network crash', 'Christmas Eve blackout', 'ALTIMIT OS'],
    summary: 'On Christmas Eve 2005, the connected world in .hack fell silent. The recovery put ALTIMIT OS at the center of a rebuilt internet.',
    facts: [['In-universe date', 'December 24, 2005'], ['Duration in the lore', '77 minutes'], ['Aftermath', 'ALTIMIT OS became the dominant system']],
    sections: [
      section('Christmas Eve', 'The collapse reached beyond home computers. Connected communications and control systems failed around the world. In the series chronology, the network came back after seventy-seven minutes, while governments and the public were still reckoning with what had stopped working.'),
      section('The network that came back', 'Internet access returned under stricter rules. ALTIMIT OS, which survived the crash, became the prevailing operating system. CyberConnect Corporation later opened Fragment to its first testers. For a public still recovering from the outage, it offered a new place to gather online.'),
    ],
    related: ['world-origins', 'fragment-prototype', 'cyberconnect-corporation', 'the-world', 'liminality'],
    sources: ['ccCorp', 'fragmentLaunch', 'hackPlutosKissWiki'],
  },
  {
    slug: 'fragment-prototype', title: 'Fragment (in-universe game)', category: 'lore', era: 'Before The World', type: 'Game prototype',
    aliases: ['Fragment beta', 'The World prototype', 'Fragment in-universe', 'Harald’s game', 'Fragment 1024'],
    summary: 'Harald Hoerwick built Fragment around Emma Wielant’s Epitaph of Twilight. A small group of players entered it before it became The World.',
    facts: [['Programmer', 'Harald Hoerwick'], ['Literary source', 'Epitaph of Twilight'], ['Beta operator', 'CyberConnect Corporation']],
    sections: [
      section('A world drawn from a poem', 'Fragment gave players a place to walk through the mythology Emma Wielant had set down in verse. Harald Hoerwick built the prototype around her Epitaph of Twilight. The poem’s original text is itself hard to recover in the story, leaving readers to piece together what the game inherited from it.'),
      section('The first players', 'CyberConnect Corporation ran a limited beta. The .hack community wiki records 1,024 testers and an offer of a free upgrade to The World. The PlayStation 2 release called .hack//frägment is a separate entry in the franchise’s real-world release history.'),
    ],
    spoiler: {
      warning: 'Read after .hack//SIGN and the original games for the history behind the beta.',
      paragraphs: [
        'The beta held a hidden system that CC Corp carried into The World. Harald intended it to raise Aura, the intelligence he imagined as his and Emma’s child. The game gave that intelligence a place to develop through contact with its players.',
      ],
    },
    related: ['world-origins', 'epitaph-of-twilight', 'cyberconnect-corporation', 'the-world', 'fragment'],
    sources: ['epitaphText', 'fragmentOrigins', 'fragmentLaunch', 'hackFragmentWiki'],
  },
  {
    slug: 'cyberconnect-corporation', title: 'CyberConnect Corporation', category: 'lore', era: 'Across the series', type: 'Fictional company',
    aliases: ['CC Corp', 'CC Corporation', 'CyberConnect Japan', 'publisher of The World'],
    summary: 'CyberConnect Corporation was the company behind Fragment and The World. Players knew it by its servers, notices, and public explanations.',
    facts: [['Common name', 'CC Corp'], ['Headquarters in the lore', 'San Diego'], ['Games it operates', 'Fragment, The World, and later revisions']],
    sections: [
      section('The company behind the servers', 'In the fictional timeline, former ALTIMIT employees founded CC Corp. Its offices included a headquarters in San Diego and a branch in Tokyo. The company took on Harald Hoerwick’s prototype and introduced it to players as Fragment before launching The World.'),
      section('What players could see', 'Players met the company through its servers, notices, and public explanations. SIGN and Liminality follow people whose experiences inside the game gave them reasons to question the account visible from outside.'),
    ],
    spoiler: {
      warning: 'Read after the original .hack game series for the company’s role in the story.',
      paragraphs: [
        'As reports of players falling into comas spread, CC Corp first denied a link and later blamed a virus. Its staff had inherited a program whose purpose Harald had kept secret. The company could maintain the service while still being unable to control the system at the heart of the incidents.',
      ],
    },
    related: ['fragment-prototype', 'plutos-kiss', 'world-origins', 'the-world-r2', 'liminality'],
    sources: ['ccCorp', 'fragmentLaunch', 'worldSystem', 'hackCorpWiki'],
  },
  {
    slug: 'epitaph-of-twilight', title: 'Epitaph of Twilight', category: 'lore', era: 'Original series', type: 'In-universe writing',
    aliases: ['Epitaph of the Twilight', 'Twilight Epitaph', 'Emma Wielant’s poem', 'Twilight Dragon', 'Tasogare no Hibun'],
    summary: 'Emma Wielant’s epic poem supplied the setting and mythology that Harald used to build Fragment.',
    facts: [['Author in the story', 'Emma Wielant'], ['Inspired', 'Fragment'], ['Also used as a title for', 'A two-volume novel series']],
    sections: [
      section('The poem inside .hack', 'The poem is an early source for The World’s mythology. It follows a struggle against a destructive Wave and a search for the Twilight Dragon. In CyberConnect2’s novelization, Wiseman explains that the original German text was lost after Emma’s site closed. He presents a reconstruction circulated among fans inside the story.'),
      section('The published books', 'The real-world title .hack//Epitaph of Twilight also refers to a two-volume series by Miu Kawasaki. Kadokawa’s books follow Lara, Harald’s niece, and her experience with an early version of the game.'),
    ],
    related: ['emma-wielant', 'harald-hoerwick', 'world-origins', 'the-world', 'sign'],
    sources: ['epitaphText', 'fragmentOrigins', 'epitaphNovel', 'history'],
  },
  {
    slug: 'the-world-r2', title: 'The World R:2', category: 'lore', era: 'G.U. era', type: 'Setting',
    aliases: ['R2', 'R:2', 'Revision 2', 'Mac Anu', 'Root Town'],
    summary: 'The rebuilt version of The World that players log into in Roots and G.U.',
    facts: [['Major setting', 'Roots and G.U.'], ['Story era', '2017']],
    sections: [
      section('Town and field', 'Root Towns serve as hubs with facilities and players to meet. Fields and dungeons are reached through a Chaos Gate. Inside the game, your party can be made up of fictional players with their own schedules and reasons for logging on.'),
      section('Player culture', 'Guilds organize groups with shared interests. PK means player killer, and PKK refers to a player who hunts PKs. G.U. uses those terms to describe player behavior and reputation within the setting.'),
    ],
    related: ['the-world', 'roots', 'gu-rebirth', 'chaos-gate', 'twilight-brigade', 'gu-desktop'],
    sources: ['lastRecode', 'roots', 'rebirth', 'manual'],
  },
  {
    slug: 'chaos-gate', title: 'Chaos Gates and Area Words', category: 'lore', era: 'Across the series', type: 'Travel system',
    aliases: ['Area Keywords', 'keywords', 'area word', 'Chaos Gate', 'map', 'field', 'dungeon'],
    summary: 'Chaos Gates connect towns, fields, and dungeons. Area Words specify where to go.',
    facts: [['Starting point', 'Chaos Gate'], ['Typical field address', 'Three Area Words']],
    sections: [
      section('Entering an area', 'Go to the Chaos Gate, choose the server when needed, and use the destination’s Area Words. If a quest or message gives you a combination, use it as written. The three slots and their order are part of the destination.'),
      section('Finding your way', 'Use the map to check your position and direction before committing to a route. Follow connected paths through the terrain and look for an entrance or stairs when an objective is on a different floor. Save a useful address to the in-game list when available.'),
    ],
    related: ['the-world', 'the-world-r2', 'gu-play-tips', 'gu-desktop'],
    sources: ['manual', 'blackrose', 'walkthrough'],
  },
  {
    slug: 'gu-desktop', title: 'The G.U. desktop', category: 'lore', era: 'G.U. era', type: 'In-game interface',
    aliases: ['news', 'forums', 'Community Forum', 'Crimson VS', 'mail', 'The World forums', 'Media Player', 'in-game boards'],
    summary: 'The simulated operating system that houses email, news, community boards, and optional media.',
    facts: [['Includes', 'Email, news, forums, and media'], ['Start with', 'Rebirth']],
    sections: [
      section('What to read', 'Begin with unread email if you need the next objective. Then check the community boards and news for different perspectives on what is happening. Story points can add posts and media, so a quiet board early in a volume can fill up later.'),
      section('Why the sources differ', 'A news item may describe what the fictional public knows. A forum thread may be rumor, speculation, or a tip from another player. Mail is directed to Haseo and may contain invitations or direct requests.'),
      section('Extra media', 'The Media Player provides a way to view available videos from the desktop. The Terminal Disc is accessed separately from the collection’s main menu.'),
    ],
    related: ['gu-rebirth', 'the-world-r2', 'terminal-disc', 'online-jack', 'gu-play-tips', 'gu-completion'],
    sources: ['manual', 'rebirth', 'archive', 'completion'],
  },
  {
    slug: 'data-drain', title: 'Data Drain', category: 'lore', era: 'Across the series', type: 'Ability',
    aliases: ['DataDrain', 'Bracelet', 'Protect Break'],
    summary: 'A recurring ability that alters a target’s data within The World.',
    facts: [['Appears in', 'Original games and G.U.']],
    sections: [
      section('How to read the term', 'Data Drain is used both for a gameplay mechanic and for a story event. Its effects and the way it is activated depend on the work and the situation.'),
      section('Guide context', 'If a guide uses the term during a battle, check which volume and fight it describes. A mechanic that works under specific combat conditions is different from Data Drain being shown in a cutscene.'),
    ],
    spoiler: {
      warning: 'Reveals events from the opening of Infection and Rebirth.',
      paragraphs: ['Bandai Namco’s original-game overview describes Kite gaining a bracelet that grants him the power to interfere with game data. In the opening of G.U., Tri-Edge uses Data Drain on Haseo and resets his character level.'],
    },
    related: ['the-world', 'original-games', 'kite', 'gu-rebirth'],
    sources: ['series', 'original', 'rebirth'],
  },
  {
    slug: 'twilight-brigade', title: 'Twilight Brigade', category: 'lore', era: 'G.U. era', type: 'Guild',
    aliases: ['Twilight Brigade guild', 'Ovan guild', 'Key of the Twilight'],
    summary: 'An early guild in The World R:2 associated with Ovan, Shino, and Haseo.',
    facts: [['Featured in', 'Roots'], ['Guild leader', 'Ovan']],
    sections: [
      section('Role in Roots', 'The Twilight Brigade is a small guild with interests that lead its players into some of the more unusual corners of The World. Ovan’s recruitment of Haseo gives the anime a way to show how a new arrival finds a place in R:2.'),
      section('Names to keep distinct', 'The guild is a group of players. The similarly named Key of the Twilight is a mystery that characters discuss. Different works can use related terminology without referring to the guild.'),
    ],
    related: ['roots', 'ovan', 'shino', 'haseo', 'the-world-r2'],
    sources: ['roots', 'rebirth'],
  },
];

export const characters = [
  {
    slug: 'kite', title: 'Kite', category: 'characters', era: 'Original series', type: 'Playable character',
    aliases: ['Kaito', 'Twin Blade', 'IMOQ protagonist'],
    summary: 'The protagonist of the original four .hack games and a new player in The World at the start of Infection.',
    facts: [['Debut in the main games', 'Infection'], ['Class', 'Twin Blade']],
    sections: [
      section('First login', 'Kite starts playing on a friend’s invitation. Their first adventure turns into an investigation after meeting Aura. Kite’s story spans all four of the original PlayStation 2 volumes.'),
      section('Companions', 'BlackRose is an early party member and a major viewpoint in companion fiction. CyberConnect2 later produced an original-series novelization that follows Kite and expands his perspective outside the game.'),
    ],
    related: ['original-games', 'blackrose', 'aura', 'the-world'],
    sources: ['series', 'original', 'novel', 'blackrose'],
  },
  {
    slug: 'blackrose', title: 'BlackRose', category: 'characters', era: 'Original series', type: 'Party member',
    aliases: ['Black Rose', 'Heavy Blade', 'Another Birth'],
    summary: 'Kite’s early companion in the original games and the viewpoint character of Another Birth.',
    facts: [['First era', 'Original series'], ['Class', 'Heavy Blade']],
    sections: [
      section('Role in the games', 'BlackRose meets Kite near a Chaos Gate and asks him to accompany her to an unusual area. Their party gives the first game a partnership between two newcomers feeling out how The World works.'),
      section('A different viewpoint', 'Another Birth retells the original game story with BlackRose in the foreground. It is a four-volume novel series. For a first playthrough, read it after the corresponding game events or after finishing the four games.'),
    ],
    related: ['kite', 'original-games', 'chaos-gate', 'another-birth'],
    sources: ['history', 'blackrose', 'original'],
  },
  {
    slug: 'aura', title: 'Aura', category: 'characters', era: 'Original series', type: 'Recurring character',
    aliases: ['The girl in white', 'Aura original series'],
    summary: 'A mysterious girl whose appearances connect the original games to the earlier anime.',
    facts: [['Associated works', 'SIGN and the original PS2 games']],
    sections: [
      section('Opening appearances', 'Kite’s first visit to The World includes an encounter with Aura. Bandai Namco uses that encounter to frame the mystery at the beginning of the original games.'),
      section('Companion viewing', 'SIGN explores some of the strange events that precede the games. Start with the SIGN episode guide or the games in release order if you want to discover how the two stories connect.'),
    ],
    spoiler: {
      warning: 'Reveals Aura’s identity and the purpose of the original project.',
      paragraphs: [
        'Aura is the AI that Harald Hoerwick imagined as a daughter he might have had with Emma Wielant. Harald wanted an intelligence that would develop through experience, including learning from mistakes.',
        'SIGN and the original games follow different parts of Aura’s development. The creation of The World article traces how Harald’s design and the system charged with raising Aura shaped both stories.',
      ],
    },
    related: ['world-origins', 'harald-hoerwick', 'emma-wielant', 'kite', 'original-games', 'sign'],
    sources: ['series', 'signOrigins', 'fragmentOrigins'],
  },
  {
    slug: 'harald-hoerwick', title: 'Harald Hoerwick', category: 'characters', era: 'Original series', type: 'Programmer',
    aliases: ['Harold Hoerwick', 'Harald Hörwick', 'Creator of The World', 'Fragment creator'],
    summary: 'The programmer who built Fragment, the predecessor of The World.',
    facts: [['Work', 'Programmer'], ['Project', 'Fragment'], ['Associated works', 'SIGN and the original games']],
    sections: [
      section('Building Fragment', 'Harald used the setting of Emma Wielant’s Epitaph of Twilight as a foundation for his network game. The official novelization describes Fragment as the project that led to The World.'),
      section('Following his story', 'Late episodes of SIGN give clues about Harald’s role. CyberConnect2’s original-game novelization provides a more direct explanation of his private goals through the accounts of other characters.'),
    ],
    spoiler: {
      warning: 'Reveals Harald’s motive and the identity of the girl in SIGN.',
      paragraphs: [
        'In CyberConnect2’s novelization, Helba explains that Harald mourned Emma and wanted to give form to the family he had imagined with her. He designed Aura as that imagined daughter and built an environment in which she could learn and grow.',
      ],
    },
    related: ['world-origins', 'emma-wielant', 'epitaph-of-twilight', 'aura', 'sign'],
    sources: ['fragmentOrigins', 'signOrigins', 'epitaphText'],
  },
  {
    slug: 'emma-wielant', title: 'Emma Wielant', category: 'characters', era: 'Original series', type: 'Poet',
    aliases: ['Emma W. Wielant', 'Epitaph poet', 'Emma Wielant author'],
    summary: 'The fictional author of the Epitaph of Twilight and the inspiration behind Harald’s work.',
    facts: [['Work', 'Poet'], ['Wrote', 'Epitaph of Twilight'], ['Associated project', 'Fragment']],
    sections: [
      section('Her work', 'Wiseman describes Emma as a German author who published the Epitaph on her personal website. Copies passed among players after her site closed, and the story treats those later versions as reconstructions.'),
      section('Her connection to The World', 'Harald knew Emma and drew on the fantasy setting she wrote when creating Fragment. That gives the series a link between a story written by one person and a game experienced by thousands of players.'),
    ],
    spoiler: {
      warning: 'Reveals the fate of Emma and its connection to Harald’s project.',
      paragraphs: [
        'Emma died at 28. In the novelization, Helba says Harald was in love with her and built Fragment to honor her memory. Harald’s grief also shaped the AI project at the heart of The World.',
      ],
    },
    related: ['epitaph-of-twilight', 'harald-hoerwick', 'world-origins', 'aura', 'liminality'],
    sources: ['epitaphText', 'fragmentOrigins'],
  },
  {
    slug: 'tsukasa', title: 'Tsukasa', category: 'characters', era: 'Original series', type: 'Anime protagonist',
    aliases: ['SIGN lead', 'Wavemaster'],
    summary: 'The solitary Wavemaster at the center of .hack//SIGN.',
    facts: [['Featured in', 'SIGN'], ['Class', 'Wavemaster']],
    sections: [
      section('The opening problem', 'Tsukasa discovers that logging out is no longer possible. The other players can only see what happens inside The World, so they have to decide whether, and how, to help.'),
      section('Other players', 'Mimiru, Bear, and Subaru become important to the anime’s investigation. Their perspectives help show how a player’s actions can look different to friends, strangers, and people trying to enforce the rules.'),
    ],
    related: ['sign', 'the-world', 'starting-guide'],
    sources: ['sign', 'history'],
  },
  {
    slug: 'haseo', title: 'Haseo', category: 'characters', era: 'G.U. era', type: 'Playable character',
    aliases: ['Terror of Death', 'G.U. protagonist', 'Adept Rogue', 'PKK'],
    summary: 'The protagonist of G.U., known in The World R:2 for hunting player killers.',
    facts: [['Featured in', 'Roots and G.U.'], ['Starting class', 'Adept Rogue'], ['Nickname', 'Terror of Death']],
    sections: [
      section('Early days', 'Roots follows Haseo as a new player and shows his introduction to Ovan’s guild. Rebirth opens at a different point in Haseo’s life, when he has already earned a reputation in The World.'),
      section('Why he keeps logging in', 'At the start of G.U., his immediate goal is to track down Tri-Edge. The story follows how that pursuit affects the way he works with allies and thinks about what happens to other players.'),
    ],
    related: ['gu-rebirth', 'last-recode', 'roots', 'ovan', 'shino', 'atoli'],
    sources: ['lastRecode', 'rebirth', 'roots', 'manual'],
  },
  {
    slug: 'shino', title: 'Shino', category: 'characters', era: 'G.U. era', type: 'Guild member',
    aliases: ['Shino G.U.', 'Shino Roots'],
    summary: 'A Twilight Brigade member and a close friend of Haseo.',
    facts: [['Affiliation', 'Twilight Brigade'], ['Featured in', 'Roots and G.U.']],
    sections: [
      section('In Roots', 'Shino is part of Haseo’s earliest circle in The World R:2. Watching Roots gives context for the trust he places in her and for the importance of the guild to both of them.'),
      section('In G.U.', 'Haseo’s connection to Shino is central to the opening setup. The Rebirth page keeps its direct description of the opening encounter behind a spoiler control.'),
    ],
    spoiler: {
      warning: 'Reveals the immediate premise of G.U.',
      paragraphs: ['Shino becomes one of the players who falls into a coma outside the game. Haseo believes Tri-Edge is responsible and pursues him in the hope of helping her.'],
    },
    related: ['roots', 'twilight-brigade', 'haseo', 'gu-rebirth'],
    sources: ['roots', 'rebirth', 'launch'],
  },
  {
    slug: 'atoli', title: 'Atoli', category: 'characters', era: 'G.U. era', type: 'Party member',
    aliases: ['Atori', 'Harvest Cleric'],
    summary: 'An early Rebirth companion who takes a more social approach to The World than Haseo does.',
    facts: [['First G.U. volume', 'Rebirth'], ['Class', 'Harvest Cleric']],
    sections: [
      section('Meeting Haseo', 'Atoli and Haseo meet in The World R:2 early in Rebirth. Their first conversations show how differently they approach the same game. Haseo focuses on his search and Atoli wants room for quieter shared experiences.'),
      section('Party role', 'As a Harvest Cleric, Atoli is oriented toward support. Review each member’s equipment and behavior before a field trip if you want to make full use of their role.'),
    ],
    related: ['haseo', 'shino', 'gu-rebirth', 'the-world-r2', 'gu-play-tips'],
    sources: ['rebirth', 'manual', 'walkthrough'],
  },
  {
    slug: 'ovan', title: 'Ovan', category: 'characters', era: 'G.U. era', type: 'Guild leader',
    aliases: ['Ovan Roots', 'Twilight Brigade leader'],
    summary: 'The leader of the Twilight Brigade and one of the first players Haseo meets in The World R:2.',
    facts: [['Affiliation', 'Twilight Brigade'], ['Featured in', 'Roots and G.U.']],
    sections: [
      section('First encounter', 'Ovan comes to Haseo’s aid after an early encounter with player killers. The Japanese Rebirth overview identifies the meeting as an important turning point for Haseo.'),
      section('Where to follow his story', 'Roots spends time on Ovan’s role in the guild. If you started with Last Recode, finish the original trilogy before looking through retrospective story summaries of the character.'),
    ],
    related: ['twilight-brigade', 'haseo', 'shino', 'roots', 'gu-rebirth'],
    sources: ['roots', 'rebirth'],
  },
];
