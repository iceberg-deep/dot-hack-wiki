import { section } from './sources.mjs';

export const world = [
  {
    slug: 'the-world', title: 'The World', category: 'lore', era: 'Across the series', type: 'Setting',
    aliases: ['fictional MMORPG', 'MMO', 'Project .hack', 'The World R:1'],
    summary: 'The fictional online role-playing game at the center of the .hack franchise.',
    facts: [['Appears across', 'Games, anime, manga, and novels'], ['Successor in G.U.', 'The World R:2']],
    sections: [
      section('Two layers of story', 'People log in to explore through avatars, form parties, share rumors, and take part in a fantasy setting. The player at the keyboard and the character that others see on-screen can have different names and backgrounds.'),
      section('A changing game', 'The original games and SIGN center on the first version. Roots and G.U. depict its rebuilt successor, R:2. Link follows a later version, R:X. When an article names a place or feature, check which version it refers to.'),
    ],
    related: ['the-world-r2', 'chaos-gate', 'sign', 'original-games', 'link'],
    sources: ['series', 'sign', 'lastRecode'],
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
    related: ['kite', 'original-games', 'sign', 'the-world'],
    sources: ['series', 'sign', 'storyYears'],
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
