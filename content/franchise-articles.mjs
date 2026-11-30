import { section } from './sources.mjs';

const dragonBall = [
  {
    slug: 'dragon-ball-manga', title: 'Dragon Ball manga', category: 'media', era: 'Original series', type: 'Manga',
    aliases: ['Toriyama', 'Shonen Jump', 'Goku', 'Bulma'],
    summary: 'Akira Toriyama’s original manga begins with Goku and Bulma searching for seven wish-granting orbs.',
    facts: [['Creator', 'Akira Toriyama'], ['Original serialization', '1984–1995'], ['Magazine', 'Weekly Shonen Jump']],
    sections: [
      section('How the adventure begins', 'Goku lives far from the city when Bulma brings him into her search for the Dragon Balls. Their trip introduces the series through exploration, martial arts, and comedy. Its cast and stakes grow over the course of the serialization.'),
      section('Reading the English editions', 'VIZ published the original run in English as Dragon Ball and Dragon Ball Z. Start with Dragon Ball volume 1 for Goku and Bulma’s first meeting. The Z books continue the same original Japanese serialization.'),
      section('Reading through the first era', 'The first hunt and Goku’s training with Master Roshi lead to the 21st World Martial Arts Tournament. The Red Ribbon Army and Fortuneteller Baba carry the next search, before the later tournaments and King Piccolo’s return. The 23rd tournament closes the original Dragon Ball line in VIZ’s English edition.'),
    ],
    related: ['dragon-balls', 'dragon-ball-anime', 'dragon-ball-z-kai', 'dragon-ball-super', 'dragon-ball-emperor-pilaf', 'dragon-ball-red-ribbon-army', 'dragon-ball-korin-tower', 'dragon-ball-fortuneteller-baba', 'dragon-ball-king-piccolo', 'dragon-ball-world-martial-arts-tournament', 'dragon-ball-capsule-corporation'],
    sources: ['dragonOfficial', 'dragonManga', 'dragonOriginalRecap', 'dragonHistoryBaba', 'dragonHistoryPiccolo'],
  },
  {
    slug: 'dragon-balls', title: 'Dragon Balls and Shenron', category: 'lore', era: 'Original series', type: 'Artifacts',
    aliases: ['Shen Long', 'Shenron', 'Earth Dragon Balls', 'wishes', 'Kami'],
    summary: 'The seven Dragon Balls of Earth can summon the dragon Shenron and grant a wish.',
    facts: [['Earth set', 'Seven Dragon Balls'], ['Dragon', 'Shenron'], ['Creator', 'Kami']],
    sections: [
      section('Gathering the seven', 'A star pattern distinguishes individual balls. Collect all seven and speak the invocation to call Shenron. The search for a complete set gives Goku and Bulma a reason to travel together at the beginning of the story.'),
      section('Limits and versions', 'Shenron’s power is bounded by the power of the being who created him. Other Dragon Ball sets and dragons appear as the series expands. When comparing rules or wishes, identify the set and the point in the story.'),
    ],
    related: ['dragon-ball-manga', 'dragon-ball-anime', 'dragon-ball-z-kai', 'dragon-ball-super'],
    sources: ['dragonWishes', 'dragonOfficial', 'dragonCommunity'],
  },
  {
    slug: 'dragon-ball-anime', title: 'Dragon Ball', category: 'media', era: 'Original series', type: 'TV anime',
    aliases: ['1986 Dragon Ball', 'original anime', 'Kid Goku'],
    summary: 'Toei’s first adaptation follows Goku’s childhood adventures, training, and early tournaments.',
    facts: [['Studio', 'Toei Animation'], ['Original Japanese run', '1986–1989'], ['TV episodes', '153'], ['Continued by', 'Dragon Ball Z']],
    sections: [
      section('The first hunt and the 21st tournament', 'Bulma takes Goku on his first search for the Dragon Balls. Emperor Pilaf and his companions also want the wish they grant. After that adventure, Goku and Krillin train under Master Roshi and take what they have learned into the 21st World Martial Arts Tournament.'),
      section('A private army and a desert palace', 'Goku’s next search brings him into the Red Ribbon Army’s territory. His travels take him through Muscle Tower, to Korin’s training ground, and eventually to Fortuneteller Baba, whose answer has a price.'),
      section('King Piccolo and the last tournament', 'The 22nd World Martial Arts Tournament introduces rivals from the Crane School. The return of King Piccolo then threatens the world outside the ring. The 23rd tournament brings the original anime’s tournament story to its last meeting before Dragon Ball Z.'),
    ],
    related: ['dragon-ball-manga', 'dragon-balls', 'dragon-ball-emperor-pilaf', 'dragon-ball-world-martial-arts-tournament', 'dragon-ball-red-ribbon-army', 'dragon-ball-korin-tower', 'dragon-ball-fortuneteller-baba', 'dragon-ball-king-piccolo', 'dragon-ball-z-kai'],
    sources: ['dragonAnime', 'dragonOriginalRecap', 'dragonHistoryBaba', 'dragonHistoryPiccolo', 'dragonCommunityHome'],
  },
  {
    slug: 'dragon-ball-z-kai', title: 'Dragon Ball Z and Dragon Ball Z Kai', category: 'media', era: 'Z era', type: 'TV anime',
    aliases: ['DBZ', 'Dragon Ball Kai', 'Dragon Ball Z Kai', 'Saiyan Saga', 'Namek Saga', 'Cell Saga', 'Buu Saga'],
    summary: 'Two television versions of the later adventures adapted from Toriyama’s original manga.',
    facts: [['Dragon Ball Z debut', '1989'], ['Kai original Japanese debut', '2009'], ['Studio', 'Toei Animation']],
    sections: [
      section('Saiyan, then Namek', 'Goku is an adult when Raditz arrives. Vegeta and Nappa follow, starting the first major conflict of the Z era. The hunt for another set of Dragon Balls then takes Bulma, Gohan, and Krillin to Namek, where Frieza’s forces are already searching.'),
      section('Androids and Majin Buu', 'A warning from Future Trunks opens the Androids and Cell story. The final major arc starts years later with Gohan in high school and brings the fighters back to a tournament as Babidi prepares to awaken Majin Buu.'),
      section('Choosing a television or manga edition', 'Toei’s 1989 series and its later Kai version cover the same main manga arcs. Kai tightens the edit, giving it different episode numbering and pacing. The arc guides use Shueisha’s continuous Japanese Tale numbering. VIZ begins its English Dragon Ball Z edition at Chapter 1.'),
    ],
    related: ['dragon-ball-saiyan-arc', 'dragon-ball-namek-frieza-arc', 'dragon-ball-androids-cell-arc', 'dragon-ball-majin-buu-arc', 'dragon-ball-anime', 'dragon-ball-manga', 'dragon-ball-super'],
    sources: ['dragonAnime', 'dragonKai', 'dragonZVizChapters', 'dragonHistorySaiyan', 'dragonHistoryZFinale'],
  },
  {
    slug: 'dragon-ball-super', title: 'Dragon Ball Super', category: 'media', era: 'Super era', type: 'TV anime and manga',
    aliases: ['DBS', 'Beerus', 'Whis', 'Super manga'],
    summary: 'A continuation of Goku’s adventures that expands the setting to multiple universes.',
    facts: [['Original TV run', '2015–2018'], ['TV episodes', '131'], ['Anime studio', 'Toei Animation'], ['Also published as', 'Manga']],
    sections: [
      section('Beerus through Universe 6', 'The original TV series opens with Beerus and Whis. Episodes 1–15 revisit the Battle of Gods story, and 16–27 revisit Resurrection ‘F’. Champa and the tournament between Universes 6 and 7 follow in episodes 28–41. Episodes 42–46 form the Copy Vegeta interlude.'),
      section('Future Trunks and Universe Survival', 'Episodes 47–76 return to Future Trunks’s timeline as a new threat emerges. In episodes 77–131, the competition broadens into the Tournament of Power, drawing teams from several universes.'),
      section('The manga and later films', 'Toyotarou’s manga tells its own versions of the main arcs and goes on to the Galactic Patrol Prisoner and Granolah stories. Dragon Ball Super: Broly and Dragon Ball Super: Super Hero are theatrical films with their own entries. The manga adapts the Super Hero film with additional chapters set around it.'),
      section('Later television projects', 'The enhanced Dragon Ball Super: Beerus began its Japanese broadcast in October 2026. Dragon Ball Super: The Galactic Patrol is a separately announced project based on the Galactic Patrol Prisoner arc.'),
    ],
    related: ['dragon-ball-super-manga', 'dragon-ball-super-broly', 'dragon-ball-super-super-hero', 'dragon-ball-z-kai', 'dragon-ball-manga', 'dragon-ball-sparking-zero'],
    sources: ['dragonSuper', 'dragonSuperTVEpisodes', 'dragonSuperTVArcs', 'dragonSuperRecap', 'dragonBrolyFilm', 'dragonSuperHeroFilm', 'dragonBeerusBroadcast', 'dragonGalacticAnime'],
  },
  {
    slug: 'dragon-ball-daima', title: 'Dragon Ball DAIMA', category: 'media', era: 'Anniversary series', type: 'TV anime',
    aliases: ['Daima', '40th anniversary'],
    summary: 'An anniversary anime in which a transformation sends Goku and his companions on a new adventure.',
    facts: [['Debut', '2024'], ['Studio', 'Toei Animation'], ['Occasion', 'Manga’s 40th anniversary']],
    sections: [
      section('Anniversary project', 'Toei announced DAIMA as part of the celebration of four decades since the manga’s first publication. The series pairs familiar characters with a new journey and a return to a smaller version of Goku.'),
      section('Where it fits for a viewer', 'The story assumes you know some faces from the earlier adventures. Keep DAIMA’s own episode order when following its story, and use the original manga or anime pages for the beginning of the franchise.'),
    ],
    related: ['dragon-ball-manga', 'dragon-ball-anime', 'dragon-ball-z-kai'],
    sources: ['dragonOfficial', 'dragonDaima', 'dragonAnime'],
  },
  {
    slug: 'dragon-ball-sparking-zero', title: 'Dragon Ball: Sparking! Zero', category: 'games', era: 'Modern games', type: 'Arena fighting game',
    aliases: ['Sparking Zero', 'Budokai Tenkaichi', 'Episode Battle', 'Custom Battle'],
    summary: 'A 3D arena fighter that continues the Budokai Tenkaichi line of Dragon Ball games.',
    facts: [['Developer', 'Spike Chunsoft'], ['Original release', 'October 2024'], ['Publisher', 'Bandai Namco']],
    sections: [
      section('What you play', 'Characters fight in three-dimensional arenas, using movement, ki attacks, and transformations. Bandai Namco places the game in the line known as Budokai Tenkaichi in English and Sparking! in Japan.'),
      section('Story and custom modes', 'Episode Battle presents fights drawn from across the franchise. Custom Battle lets players build their own scenarios. Entries in the game can show characters or forms from later series, so choose your modes with that in mind on a first watch.'),
    ],
    related: ['dragon-ball-z-kai', 'dragon-ball-super', 'dragon-ball-daima'],
    sources: ['sparking', 'sparkingLaunch'],
  },
  {
    slug: 'dragon-ball-emperor-pilaf', title: 'Emperor Pilaf', category: 'characters', era: 'Original series', type: 'Character',
    portrait: 'Emperor Pilaf in a red and cobalt cap, white neck ruff, and dark tunic',
    aliases: ['Pilaf Saga', 'Pilaf Gang', 'Pilaf’s Castle', 'Emperor Pilaf', 'Shu and Mai'],
    summary: 'From his castle, Pilaf sends Shu and Mai after the Dragon Balls. He wants one wish to make the world his.',
    facts: [['Allies', 'Shu and Mai'], ['Base', 'Pilaf’s Castle'], ['Objective', 'Wish for world domination']],
    sections: [
      section('The castle and the hunt', 'Pilaf’s castle has a dungeon, and its resident emperor means to put it to use. He has Shu and Mai gather the Dragon Balls while he makes plans for what Shenron will grant. Their hunt brings them up against Goku, Bulma, and the companions gathered along the way.'),
      section('The Pilaf Gang', 'Shu and Mai carry out Pilaf’s scouting and schemes. Traps and machines give the three of them a reach they lack as fighters, and their conviction that the next plan will work is part of the original series’ comedy.'),
    ],
    spoiler: {
      warning: 'Read after the first Dragon Ball hunt in the original manga or anime.',
      paragraphs: [
        'Pilaf succeeds in summoning Shenron, but Oolong calls out his own wish before Pilaf can speak. His prisoners have denied him the wish even while he controls the castle.',
      ],
    },
    related: ['dragon-ball-manga', 'dragon-balls', 'dragon-ball-anime', 'dragon-ball-red-ribbon-army'],
    sources: ['dragonPilafCastle', 'dragonPilafTeam', 'dragonPilafWiki'],
  },
  {
    slug: 'dragon-ball-red-ribbon-army', title: 'Red Ribbon Army', category: 'lore', era: 'Original series', type: 'Faction',
    aliases: ['Red Ribbon Army arc', 'RRA', 'Commander Red', 'Staff Officer Black', 'Muscle Tower', 'General Blue', 'Tao Pai Pai'],
    summary: 'The search for the Dragon Balls puts Goku in the path of a private army with forts, soldiers, and weapons at its command.',
    facts: [['Commander', 'Commander Red'], ['Second in command', 'Staff Officer Black'], ['Known outpost', 'Muscle Tower']],
    sections: [
      section('Garrisons and generals', 'Commander Red sends officers after the Dragon Balls while Goku searches for his grandfather’s Four-Star Ball. At Muscle Tower, the army has taken the village chief captive. Goku climbs through General White’s fortress to free him.'),
      section('The pursuit of Goku', 'The army can shift its search between officers and bases. When the army hires the mercenary Tao Pai Pai, Goku seeks help at Korin Tower. The army’s original campaign begins in the childhood story, and its name returns in later Dragon Ball works.'),
    ],
    spoiler: {
      warning: 'Read after Goku reaches Red Ribbon Army headquarters in the original story.',
      paragraphs: [
        'Commander Red has been using the army’s resources to arrange a personal wish to become taller. Learning this breaks Staff Officer Black’s loyalty. The concealed motive brings the chain of command apart at headquarters.',
      ],
    },
    related: ['dragon-ball-manga', 'dragon-balls', 'dragon-ball-korin-tower', 'dragon-ball-z-kai'],
    sources: ['dragonCommanderRed', 'dragonRibbonGoku', 'dragonRibbonWiki'],
  },
  {
    slug: 'dragon-ball-korin-tower', title: 'Korin Tower', category: 'lore', era: 'Original series', type: 'Location',
    aliases: ['Karin Tower', 'Karin Sanctuary', 'Korin', 'Karin', 'Sacred Water', 'Super Holy Water', 'Senzu Beans'],
    summary: 'Above the forest of Korin’s Sacred Land, a cat hermit guards the Sacred Water. Goku climbs the tower to prepare for another encounter with Tao Pai Pai.',
    facts: [['Resident', 'Korin, also translated as Karin'], ['At the base', 'Bora and Upa’s home'], ['First major arc', 'Red Ribbon Army']],
    sections: [
      section('From the forest to the summit', 'Bora and his son Upa live at the foot of the tower in the Sacred Land of Korin. Its pillar rises far above the trees. In the Red Ribbon Army arc, Goku scales it in search of water said to grant him the strength he needs to face Tao Pai Pai.'),
      section('The hermit’s trial', 'Korin, the cat hermit who lives at the summit, challenges Goku to take the water from him. The climb only brings him to the beginning of his training. Korin also grows Senzu Beans, which restore strength when eaten.'),
    ],
    spoiler: {
      warning: 'Read after Goku completes his first training with Korin.',
      paragraphs: [
        'The water Goku wins is ordinary. Reaching the summit and trying to catch Korin have already strengthened him. The trial makes Goku work for the change he expected a single drink to give him.',
      ],
    },
    related: ['dragon-ball-red-ribbon-army', 'dragon-balls', 'dragon-ball-manga', 'dragon-ball-anime'],
    sources: ['dragonKorinProfile', 'dragonKorinSanctuary', 'dragonKorinWiki'],
  },
  {
    slug: 'dragon-ball-capsule-corporation', title: 'Capsule Corporation', category: 'lore', era: 'Original manga', type: 'Company',
    aliases: ['Capsule Corp', 'Hoipoi Capsules', 'Hoi-Poi Capsule', 'Dr. Brief', 'West City'],
    summary: 'Dr. Brief built his West City company around a pocket-sized capsule that can hold vehicles, houses, and other full-size objects.',
    facts: [['Founder', 'Dr. Brief'], ['Base', 'West City'], ['Invention', 'Hoipoi Capsules']],
    sections: [
      section('From a pocket case to a road trip', 'Capsules turn up at the beginning of Akira Toriyama’s manga. Bulma carries transportation and a furnished house in compact capsules, which let her take the essentials along on her search for the Dragon Balls.'),
      section('Dr. Brief and West City', 'Dr. Brief invented the capsules and became Capsule Corporation’s president. Vehicles became a major business for the company. The official manga location guide places the company’s headquarters and his home laboratory at separate sites in West City.'),
      section('Bulma’s own invention', 'Bulma creates the Dragon Radar that guides her search. Goku later visits West City to ask her to repair it. The early story gives both members of the family their own inventions.'),
    ],
    spoiler: {
      warning: 'Read after Tale 251 of the original manga.',
      paragraphs: [
        'Dr. Brief modifies the spacecraft that carried Goku to Earth for the journey to Namek. He equips it with artificial gravity so Goku can train while traveling.',
      ],
    },
    related: ['dragon-ball-manga', 'dragon-balls', 'dragon-ball-anime', 'dragon-ball-z-kai'],
    sources: ['dragonCapsuleWestCity', 'dragonCapsulesOfficial', 'dragonCapsuleBrief', 'dragonManga', 'dragonCapsuleWiki'],
  },
  {
    slug: 'dragon-ball-world-martial-arts-tournament', title: 'World Martial Arts Tournament', category: 'lore', era: 'Original manga', type: 'Competition',
    aliases: ['Tenkaichi Budokai', 'Tenkaichi Budōkai', 'World Tournament', 'Papaya Island', '21st Tenkaichi Budokai'],
    summary: 'The Tenkaichi Budokai draws martial artists to an outdoor ring on Papaya Island. In the original manga, it puts Goku’s training to the test.',
    facts: [['Japanese name', 'Tenkaichi Budokai'], ['Venue', 'Papaya Island'], ['Early manga debut', 'Tale 32']],
    sections: [
      section('Inside the temple grounds', 'The tournament grounds have a separate indoor area for preliminaries and a raised outdoor ring for the main matches. A ring-out can decide a bout. The announcer also calls the action and serves as referee.'),
      section('The 21st tournament', 'The first tournament shown in the manga draws 137 entrants. Its qualifying bouts run to a one-minute time limit. Goku and Krillin arrive after training with Master Roshi, and Yamcha enters the field as well.'),
      section('A recurring place in the story', 'The 22nd and 23rd tournaments bring the cast together again. Each one tests fighters at a different point in their training, which makes the tournament a landmark for following the original story in order.'),
    ],
    spoiler: {
      warning: 'Read after Tale 193 of the original manga.',
      sections: [
        section('The winners of the first three shown tournaments', 'Jackie Chun wins the 21st, Tenshinhan wins the 22nd, and Goku wins the 23rd. The original manga records the last two results in Tales 134 and 193.'),
      ],
    },
    related: ['dragon-ball-anime', 'dragon-ball-manga', 'dragon-ball-red-ribbon-army', 'dragon-ball-korin-tower'],
    sources: ['dragonTournamentArena', 'dragonTournamentAnalysis', 'dragonTournamentViz', 'dragonTournament22', 'dragonTournament23', 'dragonTournamentWiki'],
  },
  {
    slug: 'dragon-ball-fortuneteller-baba', title: 'Fortuneteller Baba’s contest', category: 'lore', era: 'Original series', type: 'Story arc',
    aliases: ['Uranai Baba', 'Baba’s Palace', 'Fortuneteller Baba Saga', 'Baba’s tournament'],
    summary: 'One Dragon Ball eludes Bulma’s radar. At a palace in the desert, a fortune-teller offers to find it if Goku’s companions can defeat her fighters.',
    facts: [['Original work', 'Akira Toriyama’s Dragon Ball manga'], ['Setting', 'Fortuneteller Baba’s Palace'], ['Story order', 'After the Red Ribbon Army’s campaign']],
    sections: [
      section('The missing Dragon Ball', 'Goku has gathered six Dragon Balls by the time he goes to see Fortuneteller Baba. The final ball has stayed beyond the radar’s reach. Baba can locate it herself, but her fee gives the group a reason to accept her other offer and fight in her arena.'),
      section('Baba’s grounds', 'The palace stands by a desert oasis. Her contest moves across two fighting grounds with different hazards, and Goku’s party has to get past Baba’s lineup one fighter at a time. The last challenger wears a mask.'),
    ],
    spoiler: {
      warning: 'Read after the last fight at Baba’s Palace in the original manga or anime.',
      paragraphs: [
        'Baba’s masked fighter is Grandpa Gohan. He has returned from the afterlife for a brief visit and recognizes how far Goku has come since their time together. Baba honors their agreement and tells the group where to seek the missing ball.',
      ],
    },
    related: ['dragon-ball-anime', 'dragon-balls', 'dragon-ball-red-ribbon-army', 'dragon-ball-world-martial-arts-tournament', 'dragon-ball-king-piccolo'],
    sources: ['dragonBabaPalace', 'dragonHistoryBaba', 'dragonBabaViz', 'dragonBabaWiki'],
  },
  {
    slug: 'dragon-ball-king-piccolo', title: 'King Piccolo', category: 'lore', era: 'Original series', type: 'Story arc',
    aliases: ['King Piccolo Saga', 'Demon King Piccolo', 'Piccolo Daimao', 'King Castle', 'Greater Demon King Piccolo'],
    summary: 'After the 22nd tournament, a demon king from an earlier age resurfaces and sends his followers after the Dragon Balls.',
    facts: [['Original work', 'Akira Toriyama’s Dragon Ball manga'], ['Story order', 'After the 22nd World Martial Arts Tournament'], ['Central location', 'King Castle']],
    sections: [
      section('A threat after the tournament', 'The fighting at the 22nd tournament has barely ended when the old Demon King Piccolo returns. His followers seek the Dragon Balls and target martial artists. Master Roshi remembers the last time Piccolo appeared and the technique his teacher used to seal him away.'),
      section('The king’s city', 'King Castle is the seat of Earth’s king. Piccolo’s ambitions carry the story from the martial arts circuit to the center of the capital, and Goku has to prepare away from the city before challenging him.'),
    ],
    spoiler: {
      warning: 'Read after King Piccolo’s final battle in the original story.',
      paragraphs: [
        'Goku kills King Piccolo, but Piccolo sends an egg away in his final moments. The resulting Piccolo grows into the fighter who challenges Goku at the 23rd World Martial Arts Tournament.',
      ],
    },
    related: ['dragon-ball-anime', 'dragon-ball-world-martial-arts-tournament', 'dragon-ball-fortuneteller-baba', 'dragon-ball-korin-tower', 'dragon-ball-saiyan-arc'],
    sources: ['dragonOriginalRecap', 'dragonKingCastle', 'dragonHistoryPiccolo', 'dragonKingPiccoloWiki'],
  },
  {
    slug: 'dragon-ball-saiyan-arc', title: 'Saiyan arc', category: 'lore', era: 'Z era', type: 'Story arc',
    aliases: ['Saiyan Saga', 'Vegeta Saga', 'Raditz', 'Nappa', 'Saiyan invasion', 'Saiyan pods'],
    summary: 'Raditz arrives on Earth with news about Goku’s origins. Goku and Piccolo face a threat that forces them to fight on the same side.',
    facts: [['Original work', 'Akira Toriyama’s Dragon Ball manga'], ['Shueisha digital color edition', 'Tales 195–243'], ['Screen versions', 'Dragon Ball Z and Dragon Ball Z Kai']],
    sections: [
      section('A stranger from space', 'The story returns to Goku as an adult and introduces his young son, Gohan. The arrival of Raditz links Goku’s childhood to the Saiyans. When their encounter puts Gohan in danger, Goku joins forces with Piccolo to get him back.'),
      section('Two more arrivals', 'Vegeta and Nappa follow Raditz to Earth. During the wait, Earth’s fighters train for the attack and Piccolo prepares Gohan. In VIZ’s split English edition, this story begins with Dragon Ball Z Chapter 1. Shueisha’s Japanese color edition keeps the earlier Dragon Ball numbering.'),
    ],
    spoiler: {
      warning: 'Read after Tale 243 in Shueisha’s continuous numbering or after the Saiyan conflict in your TV edition.',
      paragraphs: [
        'Raditz identifies himself as Goku’s brother. Goku dies fighting him and later returns to face Vegeta. Piccolo dies protecting Gohan in the fight with Nappa. Goku asks Krillin to spare the defeated Vegeta, who leaves Earth. Piccolo’s death sends the survivors looking for another set of Dragon Balls.',
      ],
    },
    related: ['dragon-ball-z-kai', 'dragon-ball-anime', 'dragon-ball-manga', 'dragon-ball-namek-frieza-arc'],
    sources: ['dragonSaiyanFirst', 'dragonSaiyanLast', 'dragonZVizChapters', 'dragonHistorySaiyan', 'dragonSaiyanWiki'],
  },
  {
    slug: 'dragon-ball-namek-frieza-arc', title: 'Namek and Frieza arc', category: 'lore', era: 'Z era', type: 'Story arc',
    aliases: ['Frieza Saga', 'Namek Saga', 'Planet Namek', 'Freeza', 'Namekian Dragon Balls', 'Ginyu Force'],
    summary: 'Bulma, Gohan, and Krillin travel to Namek to find its Dragon Balls. Frieza’s forces and Vegeta want the same prize.',
    facts: [['Original work', 'Akira Toriyama’s Dragon Ball manga'], ['Shueisha digital color edition', 'Tales 244–329'], ['Main setting', 'Planet Namek']],
    sections: [
      section('A second set of Dragon Balls', 'Bulma, Gohan, and Krillin find a land of blue-green fields, pale domed houses, and islands beneath a green sky. The Namekians keep their Dragon Balls in villages. The visitors must make contact while Frieza’s men are already searching for them.'),
      section('Three parties in the hunt', 'Frieza commands the largest force on the planet, while Vegeta conducts his own search. The travelers from Earth have to stay out of reach and work with allies they meet along the way. The arc brings the scale of the wider Dragon Ball universe into focus through one planet.'),
    ],
    spoiler: {
      warning: 'Read after Tale 329 or the end of the Namek story in your TV edition.',
      paragraphs: [
        'Krillin’s death at Frieza’s hands prompts Goku’s first Super Saiyan transformation. Namek is destroyed after their duel. The Namekians’ own dragon, Porunga, makes possible a series of wishes that bring survivors and some of the fallen back into the story.',
      ],
    },
    related: ['dragon-ball-z-kai', 'dragon-ball-saiyan-arc', 'dragon-balls', 'dragon-ball-androids-cell-arc'],
    sources: ['dragonNamekFirst', 'dragonNamekLast', 'dragonNamekPlanet', 'dragonHistorySaiyan', 'dragonFriezaWiki'],
  },
  {
    slug: 'dragon-ball-androids-cell-arc', title: 'Androids and Cell arc', category: 'lore', era: 'Z era', type: 'Story arc',
    aliases: ['Androids Saga', 'Cell Saga', 'Cell Games Saga', 'Future Trunks', 'Dr. Gero', 'Cell Games'],
    summary: 'A visitor from the future warns of androids about to attack Earth. The warning leads to a creation named Cell and a tournament on his terms.',
    facts: [['Original work', 'Akira Toriyama’s Dragon Ball manga'], ['Shueisha digital color edition', 'Tales 330–420'], ['Story span', 'Future Trunks through the Cell Games']],
    sections: [
      section('A warning from the future', 'Future Trunks comes to Earth’s present with a deadline and a place to meet. The warning gives Goku and his friends time to train. The machines they encounter bring Dr. Gero and the legacy of the Red Ribbon Army into the story.'),
      section('Cell’s challenge', 'Cell stages his own tournament on an isolated square stone platform. He borrows the form of the World Martial Arts Tournament and sets his own stakes. The site and the interval before it begins give the fighters a last chance to prepare.'),
    ],
    spoiler: {
      warning: 'Read after Tale 420 or the end of the Cell Games in your TV edition.',
      paragraphs: [
        'Goku gives up his life in an attempt to prevent Cell from destroying Earth. Cell returns to the ring, where Gohan defeats him with a final Kamehameha. Trunks goes back to his own timeline and destroys the androids and Cell there.',
      ],
    },
    related: ['dragon-ball-z-kai', 'dragon-ball-namek-frieza-arc', 'dragon-ball-red-ribbon-army', 'dragon-ball-world-martial-arts-tournament', 'dragon-ball-majin-buu-arc'],
    sources: ['dragonCellFirst', 'dragonCellLast', 'dragonCellArena', 'dragonHistoryZFinale', 'dragonCellWiki'],
  },
  {
    slug: 'dragon-ball-majin-buu-arc', title: 'Majin Buu arc', category: 'lore', era: 'Z era', type: 'Story arc',
    aliases: ['Majin Buu Saga', 'Buu Saga', 'Boo', 'Babidi', 'Great Saiyaman', 'Satan City'],
    summary: 'Gohan starts high school and prepares for a martial arts tournament. The wizard Babidi is gathering energy to awaken Majin Buu.',
    facts: [['Original work', 'Akira Toriyama’s Dragon Ball manga'], ['Shueisha digital color edition', 'Tales 421–519'], ['Opening setting', 'Satan City']],
    sections: [
      section('A new tournament', 'Several years after the Cell Games, Gohan begins attending high school and adopts the Great Saiyaman identity. A new World Martial Arts Tournament brings the fighters together again and gives Gohan a reason to train with his younger brother, Goten.'),
      section('Babidi’s buried ship', 'Babidi works from a spacecraft hidden underground in a remote stretch of country. The tournament brings his agents near powerful fighters. The story descends through the ship as the newcomers learn what he needs to release Majin Buu.'),
    ],
    spoiler: {
      warning: 'Read after Tale 519 or the finale of the Majin Buu story in your TV edition.',
      paragraphs: [
        'Goku destroys the final hostile Buu with a Spirit Bomb drawing energy from the restored people of Earth. A later tournament in the manga introduces Uub, the reincarnation Goku hoped to meet. This tournament forms the original manga’s closing sequence.',
      ],
    },
    related: ['dragon-ball-z-kai', 'dragon-ball-androids-cell-arc', 'dragon-ball-world-martial-arts-tournament', 'dragon-ball-super'],
    sources: ['dragonBuuFirst', 'dragonBuuLast', 'dragonBabidiSite', 'dragonHistoryZFinale', 'dragonBuuWiki'],
  },
  {
    slug: 'dragon-ball-super-manga', title: 'Dragon Ball Super manga', category: 'media', era: 'Super era', type: 'Manga',
    aliases: ['Toyotarou', 'Galactic Patrol Prisoner', 'Granolah the Survivor', 'New Namek', 'Super Hero arc', 'Saiyaman X'],
    summary: 'The print version of Dragon Ball Super follows the early multiverse stories and continues with the Galactic Patrol, Granolah, and Super Hero arcs.',
    facts: [['Story credit', 'Akira Toriyama'], ['Manga by', 'Toyotarou'], ['English publisher', 'VIZ Media']],
    sections: [
      section('Beerus through Universe Survival', 'The manga opens with Beerus, the god of destruction, in volume 1. Universe 6 follows across volumes 1–2, Future Trunks across 2–5, and Universe Survival across 5–9. These titles are also used for parts of the original TV run. The two versions develop individual scenes and fights in their own ways.'),
      section('The Galactic Patrol and Planet Cereal', 'The Galactic Patrol Prisoner arc starts in volume 9 with a threat from an escaped prisoner and a return to New Namek. Granolah the Survivor starts in volume 15 and follows a bounty hunter from Planet Cereal. Volume 20 brings that story to a close and opens a new one.'),
      section('The Super Hero chapters', 'Chapters 88–90 follow Goten and Trunks before the events of the Super Hero film. Chapters 91–100 adapt its central story. Chapters 101–103 follow the events with new material. Chapter 104 is a separately published story about the origin of Saiyaman X.'),
    ],
    related: ['dragon-ball-super', 'dragon-ball-manga', 'dragon-ball-super-broly', 'dragon-ball-super-super-hero', 'dragon-ball-namek-frieza-arc'],
    sources: ['dragonSuperViz', 'dragonSuperRecap', 'dragonMoroOfficial', 'dragonGranolahEnd', 'dragonToyotarouSuperHero', 'dragonSuperManga104', 'dragonSuperMangaWiki'],
  },
  {
    slug: 'dragon-ball-super-broly', title: 'Dragon Ball Super: Broly', category: 'media', era: 'Super era', type: 'Animated film',
    aliases: ['DBS Broly', '2018 Broly movie', 'Vampa', 'Paragus', 'Cheelai and Lemo', 'Broly Super'],
    summary: 'After the Tournament of Power, Goku and Vegeta meet Broly, a Saiyan who spent years in exile on the planet Vampa.',
    facts: [['Japanese release', '2018'], ['Studio', 'Toei Animation'], ['Story and screenplay', 'Akira Toriyama']],
    sections: [
      section('Vampa and the Saiyans', 'The film follows Broly from his exile as a child to his years on the barren planet Vampa with his father, Paragus. Cheelai and Lemo find them while scouting for the Frieza Force. The encounter draws Broly into an older dispute between Saiyan families.'),
      section('Where the film fits', 'The story returns to Goku and Vegeta after the Tournament of Power. This entry follows the 2018 film’s version of Broly, whose background is given in its own opening scenes.'),
    ],
    spoiler: {
      warning: 'Read after the 2018 Broly film.',
      paragraphs: [
        'Frieza kills Paragus and uses the death to push Broly into a transformation. Goku and Vegeta fuse into Gogeta. Cheelai uses Shenron’s wish to send Broly back to Vampa before the fight can end with his death.',
      ],
    },
    related: ['dragon-ball-super', 'dragon-ball-super-manga', 'dragon-ball-super-super-hero', 'dragon-ball-saiyan-arc'],
    sources: ['dragonBrolyFilm', 'dragonBrolyCharacter', 'dragonBrolyWiki'],
  },
  {
    slug: 'dragon-ball-super-super-hero', title: 'Dragon Ball Super: Super Hero', category: 'media', era: 'Super era', type: 'Animated film',
    aliases: ['DBS Super Hero', '2022 Super Hero film', 'Gamma 1', 'Gamma 2', 'Piccolo and Gohan', 'Magenta'],
    summary: 'The revived Red Ribbon Army sends new androids into a conflict that puts Piccolo and Gohan at the center of the film.',
    facts: [['Japanese release', '2022'], ['Studio', 'Toei Animation'], ['Story and screenplay', 'Akira Toriyama']],
    sections: [
      section('The army returns', 'The Red Ribbon Army has regrouped and employs the scientist Dr. Hedo. Its androids Gamma 1 and Gamma 2 see themselves as superheroes. An encounter with Gamma 2 draws Piccolo toward the army’s secluded base.'),
      section('The film and the manga', 'The 2022 film gives Piccolo and Gohan its central roles. Dragon Ball Super later revisits the events in print, with a Goten and Trunks prelude and follow-up chapters on either side of its adaptation.'),
    ],
    spoiler: {
      warning: 'Read after the 2022 Super Hero film.',
      paragraphs: [
        'The army releases Cell Max before it can control him. Gamma 2 sacrifices himself in the ensuing fight. Piccolo holds Cell Max long enough for Gohan, in his new Beast form, to finish him with a Special Beam Cannon.',
      ],
    },
    related: ['dragon-ball-super', 'dragon-ball-super-manga', 'dragon-ball-super-broly', 'dragon-ball-red-ribbon-army', 'dragon-ball-androids-cell-arc'],
    sources: ['dragonSuperHeroFilm', 'dragonSuperHeroOfficial', 'dragonToyotarouSuperHero', 'dragonSuperHeroWiki'],
  },
];

const gundam = [
  {
    slug: 'mobile-suit-gundam', title: 'Mobile Suit Gundam', category: 'media', era: 'Universal Century', type: 'TV anime',
    aliases: ['First Gundam', 'Original Mobile Suit Gundam story', 'Gundam 0079', 'Amuro Ray', 'Char Aznable', 'White Base'],
    summary: 'The 1979 series follows Amuro Ray and the crew of the White Base during the One Year War.',
    facts: [['Studio', 'Sunrise'], ['Japanese debut', '1979'], ['TV episodes', '43'], ['Setting', 'Universal Century 0079']],
    sections: [
      section('Side 7 and the White Base', 'The Principality of Zeon is at war with the Earth Federation in Universal Century 0079. When Zeon attacks the Side 7 space colony, civilian Amuro Ray takes control of the Federation’s prototype RX-78-2 Gundam. He escapes aboard the White Base with refugees and an inexperienced crew who must keep the ship moving through a war zone.'),
      section('Who to follow', 'Bright Noa takes command of the White Base. Amuro becomes the Gundam’s pilot, while people he knew as civilians take on duties aboard the ship. The Zeon officer Char Aznable pursues the White Base and becomes Amuro’s main rival.'),
      section('Starting with the original', 'The first television series has 43 episodes. Sunrise also released compilation films. The story recap below follows the 1979 television series.'),
    ],
    spoiler: {
      warning: 'Covers all 43 episodes, including the outcome of the One Year War.',
      sections: [
        section('Leaving Side 7 · Episodes 1–10', 'Amuro learns to use the Gundam under pressure while the White Base carries survivors away from Side 7. Char pursues the ship to Earth and fights alongside Garma Zabi. Char then lets Garma’s force fly into the White Base’s attack, pursuing his own feud with the Zabi family from within Zeon’s military.'),
        section('Fighting on Earth · Episodes 11–30', 'Amuro clashes with Bright over what the crew can ask of him, leaves the ship for a time, and encounters the Zeon commander Ramba Ral. Ral treats him with respect even though they are on opposite sides. Their fighting and the attack on the Federation headquarters at Jaburo show the growing cost of keeping the White Base and its inexperienced crew in service.'),
        section('Back in space · Episodes 31–41', 'The White Base joins the later space campaign. The story introduces Newtypes, whose heightened perceptions can allow them to sense and communicate with one another. Amuro connects with Lalah Sune, a Zeon pilot close to Char. During their battle, Lalah intercepts Amuro’s attack on Char and is killed, leaving both pilots affected by the same loss.'),
        section('A Baoa Qu · Episodes 42–43', 'The Federation attacks Zeon’s fortress at A Baoa Qu. The Gundam and Char’s Zeong cripple each other, and the two pilots fight on foot. Char kills Kycilia Zabi as she tries to leave the fortress. With the White Base disabled, Amuro uses his perception to guide his friends toward safety, then escapes in the Core Fighter and rejoins them as the battle ends.'),
      ],
    },
    related: ['gundam-universal-century', 'gundam-one-year-war', 'gundam-rx-78-2', 'gundam-wing', 'gundam-side-7', 'gundam-white-base', 'gundam-zeon', 'gundam-amuro-ray', 'gundam-char-aznable', 'gundam-zeta'],
    sources: ['gundamOriginal', 'gundamOfficial', 'gundamEpisode10', 'gundamEpisode19', 'gundamEpisode29', 'gundamEpisode41', 'gundamEpisode43', 'gundamFinale', 'gundamWhiteBaseModel'],
  },
  {
    slug: 'gundam-universal-century', title: 'Universal Century', category: 'lore', era: 'Universal Century', type: 'Continuity',
    aliases: ['UC', 'U.C.', 'Gundam timeline', 'space colonies'],
    summary: 'Gundam’s original continuity connects stories about Earth, space colonies, and successive wars.',
    facts: [['Introduced in', 'Mobile Suit Gundam'], ['Initial story year', 'U.C. 0079']],
    sections: [
      section('The original war', 'The Universal Century is the calendar shared by the original Mobile Suit Gundam and its successors. Begin with U.C. 0079 and the original television series. Amuro and Char give two perspectives on the One Year War, and White Base gives the story a route from colony to colony.'),
      section('The television and film sequence', 'Zeta Gundam opens in U.C. 0087 and follows the Gryps Conflict. Gundam ZZ opens in U.C. 0088 around the Shangri-La colony. Char’s Counterattack returns to Amuro and Char in U.C. 0093. These dates identify the setting. The release years appear on the individual works.'),
      section('Other Gundam calendars', 'Gundam Wing takes place in After Colony. The Witch from Mercury takes place in Ad Stella. Each uses its own history and entry point.'),
    ],
    related: ['mobile-suit-gundam', 'gundam-one-year-war', 'gundam-amuro-ray', 'gundam-char-aznable', 'gundam-zeta', 'gundam-zz', 'gundam-chars-counterattack', 'gundam-wing', 'gundam-witch-from-mercury'],
    sources: ['gundamOfficial', 'gundamHistory', 'gundamZetaOfficial', 'gundamZZOfficial', 'gundamCCASunrise'],
  },
  {
    slug: 'gundam-one-year-war', title: 'One Year War', category: 'lore', era: 'Universal Century', type: 'Historical event',
    aliases: ['One-Year War', 'Zeon', 'Earth Federation', 'U.C. 0079', 'OYW'],
    summary: 'The war between the Earth Federation and the Principality of Zeon forms the setting of the first Gundam series.',
    facts: [['Begins', 'U.C. 0079'], ['Main sides', 'Earth Federation and Principality of Zeon'], ['First depicted in', 'Mobile Suit Gundam']],
    sections: [
      section('What drives the first series', 'Zeon’s conflict with the Earth Federation brings fighting to the colonies and to Earth. The first show follows one ship and its crew through that larger war, with mobile suits changing how the two sides fight.'),
      section('How to use later references', 'Later works can return to the conflict with a different unit, location, or point of view. Consult the production title as well as the year when comparing accounts of a battle.'),
    ],
    related: ['mobile-suit-gundam', 'gundam-rx-78-2', 'gundam-universal-century'],
    sources: ['gundamOriginal', 'gundamHistory', 'gundamCommunity', 'gundamMusaiVisual', 'gundamSalamisVisual', 'gundamZakuVisual', 'gundamGMVisual'],
  },
  {
    slug: 'gundam-rx-78-2', title: 'RX-78-2 Gundam', category: 'lore', era: 'Universal Century', type: 'Mobile suit',
    aliases: ['Gundam mobile suit', 'RX782', 'RX 78 2', 'Amuro’s Gundam'],
    summary: 'The Earth Federation prototype piloted by Amuro Ray in the original Mobile Suit Gundam.',
    facts: [['Model', 'RX-78-2'], ['Pilot', 'Amuro Ray'], ['Affiliation', 'Earth Federation']],
    sections: [
      section('Where it appears', 'The prototype enters the story during an attack on the colony where Amuro lives. It gives the White Base crew a mobile suit capable of confronting Zeon’s machines while the Federation develops its own forces.'),
      section('Reading a model number', 'RX-78-2 identifies this particular machine. Gundam is also used for mobile suits in other stories. Use the model number and the story’s timeline when you want the history of a specific suit.'),
    ],
    related: ['mobile-suit-gundam', 'gundam-one-year-war', 'gundam-universal-century', 'gundam-breaker-4'],
    sources: ['gundamOriginal', 'gundamHistory', 'gundamSuitCommunity', 'gundamRX78EarlyFrame', 'gundamRX78RearVisual'],
  },
  {
    slug: 'gundam-wing', title: 'Mobile Suit Gundam Wing', category: 'media', era: 'After Colony', type: 'TV anime',
    aliases: ['Gundam Wing', 'AC 195', 'Operation Meteor', 'After Colony'],
    summary: 'Five pilots bring Gundams to Earth during a conflict over the independence of space colonies.',
    facts: [['Japanese debut', '1995'], ['Episodes', '49'], ['Setting', 'After Colony 195']],
    sections: [
      section('Operation Meteor', 'In After Colony 195, five young pilots are sent to Earth with Gundams to fight against the Alliance’s hold on the space colonies. Heero Yuy’s mission brings him into contact with Relena Darlian, whose own story follows the political choices surrounding the conflict.'),
      section('The After Colony setting', 'Wing introduces the Earth Sphere Alliance and the organization known as OZ. The war draws politicians, pilots, and the colonies into different visions for independence and peace. The 49-episode original television series is the starting point for the After Colony reading path.'),
      section('Where to continue', 'Endless Waltz follows the television story in A.C. 196. The three-episode OVA came first, followed by a theatrical Special Edition. Its synopsis assumes you have seen the end of Wing.'),
    ],
    related: ['gundam-wing-endless-waltz', 'mobile-suit-gundam', 'gundam-universal-century'],
    sources: ['gundamWing', 'gundamWingOfficial', 'gundamEWOfficial'],
  },
  {
    slug: 'gundam-witch-from-mercury', title: 'Mobile Suit Gundam: The Witch from Mercury', category: 'media', era: 'Ad Stella', type: 'TV anime',
    aliases: ['G-Witch', 'Witch from Mercury', 'Ad Stella', 'Suletta Mercury', 'Gundam Aerial'],
    summary: 'Suletta Mercury arrives at a school where students use mobile suit duels to settle disputes.',
    facts: [['Japanese debut', '2022'], ['Story calendar', 'Ad Stella'], ['School', 'Asticassia School of Technology']],
    sections: [
      section('First steps in Ad Stella', 'Suletta transfers from Mercury and brings the Gundam Aerial with her. The opening uses the academy, its duels, and its connections to major corporations to introduce this timeline.'),
      section('Viewing order', 'The official story guide starts with Prologue and continues into the numbered episodes. Watch the prologue before episode 1 for the background it gives to the technology and the setting.'),
    ],
    related: ['gundam-wing', 'mobile-suit-gundam', 'gundam-universal-century', 'gundam-breaker-4'],
    sources: ['gundamWitch', 'gundamOfficial', 'gundamAerialVisual', 'gundamDilanzaVisual'],
  },
  {
    slug: 'gundam-breaker-4', title: 'Gundam Breaker 4', category: 'games', era: 'Modern games', type: 'Action game',
    aliases: ['GB4', 'Gunpla', 'model kits', 'diorama mode'],
    summary: 'Build a custom Gunpla, collect parts in combat, and use them to customize your next machine.',
    facts: [['Original release', 'August 2024'], ['Publisher', 'Bandai Namco'], ['Mode', 'Single player and cooperative multiplayer']],
    sections: [
      section('The build and battle loop', 'Complete missions and collect components from opposing machines. Combine those parts with your own build, customize its appearance, and bring it into another mission. The game draws its kits from across Gundam’s timelines.'),
      section('Gunpla and display', 'Gunpla is the franchise’s model-kit line. The game presents a digital version of the hobby, including a Diorama Mode for arranging and displaying a custom build.'),
    ],
    related: ['gundam-rx-78-2', 'gundam-wing', 'gundam-witch-from-mercury'],
    sources: ['gundamBreaker', 'gundamBreakerLaunch'],
  },
  {
    slug: 'gundam-side-7', title: 'Side 7', category: 'lore', era: 'Universal Century', type: 'Space colony',
    aliases: ['Side 7 colony', 'Side Seven', 'Noa colony', 'Operation V', 'Gundam Rising'],
    summary: 'Side 7 is an unfinished colony in U.C. 0079. The Federation’s secret mobile suit trials bring the war to the place Amuro Ray calls home.',
    facts: [['War era', 'Universal Century 0079'], ['Location', 'Earth–Moon L3 region'], ['Seen in', 'Mobile Suit Gundam, episode 1']],
    sections: [
      section('A colony under construction', 'A Side groups space colonies, but Side 7 has only one unfinished colony when the original series begins. Civilians live there while the Earth Federation uses part of it to test the mobile suits developed under Operation V. The same walls shelter Amuro Ray’s home and the secret that draws Zeon there.'),
      section('The attack', 'When Zeon’s Zakus enter Side 7, Amuro takes the controls of an RX-78-2 Gundam. Refugees leave the damaged colony aboard White Base. The raid opens the series, and the flight aboard White Base carries its survivors into the larger war.'),
    ],
    related: ['mobile-suit-gundam', 'gundam-white-base', 'gundam-rx-78-2', 'gundam-one-year-war', 'gundam-zeon'],
    sources: ['gundamOriginal', 'gundamEpisode1', 'gundamSide7Wiki'],
  },
  {
    slug: 'gundam-white-base', title: 'White Base', category: 'lore', era: 'Universal Century', type: 'Warship',
    aliases: ['SCV-70 White Base', 'White Base crew', 'Bright Noa', 'Pegasus-class', 'Trojan Horse'],
    summary: 'White Base leaves Side 7 carrying refugees and the prototype Gundam. The short-handed crew soon depends on civilians to keep the ship moving.',
    facts: [['Affiliation', 'Earth Federation Forces'], ['Class', 'Pegasus-class assault carrier'], ['Command during the series', 'Bright Noa']],
    sections: [
      section('A carrier with refugees aboard', 'White Base comes to Side 7 as a Federation carrier connected to Operation V. After the Zeon raid it takes aboard survivors alongside the prototype mobile suits. The Gundam’s bay and the refugees’ quarters share one hull as the ship leaves the colony.'),
      section('A crew assembled under fire', 'Bright Noa takes command of a crew short on experience and personnel. Amuro pilots the Gundam, and other young people on board take on duties as the ship moves through the war. Their dependence on White Base gives the series a single place to return to, even when the fighting shifts from space to Earth.'),
    ],
    related: ['mobile-suit-gundam', 'gundam-side-7', 'gundam-rx-78-2', 'gundam-one-year-war', 'gundam-zeon'],
    sources: ['gundamOriginal', 'gundamEpisode1', 'gundamWhiteBaseWiki', 'gundamWhiteBaseModel'],
  },
  {
    slug: 'gundam-zeon', title: 'Principality of Zeon', category: 'lore', era: 'Universal Century', type: 'Faction',
    aliases: ['Zeon', 'Duchy of Zeon', 'Side 3', 'Zabi family', 'Degwin Zabi', 'Zeon Zum Deikun', 'Zaku II'],
    summary: 'The Principality rules Side 3 under the Zabi family. Its war against the Earth Federation defines the original Mobile Suit Gundam.',
    facts: [['Territory', 'Side 3'], ['Ruling family', 'Zabi'], ['Major conflict', 'One Year War']],
    sections: [
      section('From republic to principality', 'Zeon Zum Deikun led the republic that preceded the Principality. After his death, Degwin Zabi took power and the Zabi family consolidated its rule in Side 3. The movement for space-colony independence became bound to the fortunes of a single household.'),
      section('Zeon in U.C. 0079', 'The Principality goes to war against the Earth Federation, with mobile suits such as the Zaku II giving its forces an early advantage. The original series introduces that power at Side 7, where a raid on Federation prototypes reaches the civilian colony around them.'),
    ],
    related: ['gundam-universal-century', 'gundam-one-year-war', 'mobile-suit-gundam', 'gundam-side-7', 'gundam-white-base'],
    sources: ['gundamOfficial', 'gundamHistory', 'gundamZeonWiki'],
  },
  {
    slug: 'gundam-amuro-ray', title: 'Amuro Ray', category: 'characters', era: 'Universal Century', type: 'Character',
    portrait: 'Amuro Ray in a pale blue civilian jacket, holding a white Operation V file',
    aliases: ['Amuro', 'White Base pilot', 'RX-78-2 pilot', 'Side 7 civilian'],
    summary: 'A civilian from Side 7 takes the controls of the Federation’s prototype Gundam during a Zeon raid.',
    facts: [['Debut', 'Mobile Suit Gundam, episode 1'], ['First home shown', 'Side 7'], ['Mobile suit', 'RX-78-2 Gundam']],
    sections: [
      section('From the colony to White Base', 'Amuro is a technically minded civilian with time for machines until Zeon mobile suits enter his colony. Finding the prototype’s manual lets him take the controls of the RX-78-2 during the attack. Amuro and other refugees leave aboard White Base, where the crew comes to rely on him as a pilot.'),
      section('The Red Comet', 'In the second television episode, Amuro has to fight Char Aznable while White Base is still escaping. The duel tests what an inexperienced pilot can do in the prototype. Amuro has to adapt to the demands of a military crew after leaving his civilian life in the colony.'),
    ],
    spoiler: {
      warning: 'Read after episode 41 of the original Mobile Suit Gundam.',
      paragraphs: [
        'Amuro’s Newtype perceptions let him connect with Lalah Sune even though she pilots for Zeon. Lalah intervenes during his fight with Char and is killed. The encounter marks both pilots and gives their rivalry a shared loss.',
      ],
    },
    related: ['mobile-suit-gundam', 'gundam-char-aznable', 'gundam-side-7', 'gundam-white-base', 'gundam-rx-78-2', 'gundam-chars-counterattack'],
    sources: ['gundamAmuroProfile', 'gundamEpisode1', 'gundamEpisode2', 'gundamEpisode41', 'gundamAmuroWiki', 'gundamAmuroFileVisual'],
  },
  {
    slug: 'gundam-char-aznable', title: 'Char Aznable', category: 'characters', era: 'Universal Century', type: 'Character',
    portrait: 'Char Aznable in his scarlet Zeon uniform, white helmet and pale blue mask',
    aliases: ['Char', 'Red Comet', 'Char’s Zaku II', 'Zeon ace'],
    summary: 'Zeon’s Red Comet pursues White Base during the One Year War and becomes Amuro Ray’s rival.',
    facts: [['Debut', 'Mobile Suit Gundam, episode 1'], ['Known as', 'The Red Comet'], ['Early mobile suit', 'MS-06S Zaku II commander type']],
    sections: [
      section('A reconnaissance mission', 'Char leads the Zeon force watching the Federation at Side 7. An attack by the reconnaissance detachment brings the new Gundam into the war. Char takes up the pursuit when White Base leaves the colony, facing Amuro in a red Zaku II configured for a commander.'),
      section('The officer behind the mask', 'Char’s helmet, visor, and red uniform are familiar sights in the original television series. His reputation follows him from one posting to another. Amuro first knows him by his mobile suit and the way he moves in battle.'),
    ],
    spoiler: {
      warning: 'Read after episode 38 of the original Mobile Suit Gundam.',
      paragraphs: [
        'Char was born Casval Rem Deikun. He is Sayla Mass’s brother, and both are children of Zeon Zum Deikun. Char holds the Zabi family responsible for his family’s ruin and pursues his own revenge while serving in Zeon’s military.',
      ],
    },
    related: ['mobile-suit-gundam', 'gundam-amuro-ray', 'gundam-one-year-war', 'gundam-zeon', 'gundam-chars-counterattack'],
    sources: ['gundamCharProfile', 'gundamCharZaku', 'gundamEpisode1', 'gundamEpisode2', 'gundamEpisode38', 'gundamCharWiki', 'gundamCharOriginalVisual'],
  },
  {
    slug: 'gundam-zeta', title: 'Mobile Suit Zeta Gundam', category: 'media', era: 'Universal Century', type: 'TV anime',
    aliases: ['Zeta Gundam', 'Gundam Z', 'UC 0087', 'Gryps Conflict', 'Kamille Bidan', 'AEUG', 'Titans', 'Gundam Mk-II'],
    summary: 'In U.C. 0087, the Titans tighten their grip on the colonies and Kamille Bidan is drawn into the AEUG’s resistance.',
    facts: [['Setting opens', 'U.C. 0087'], ['Original run', '1985–1986'], ['TV episodes', '50']],
    sections: [
      section('After the One Year War', 'The Titans operate within the Earth Federation and enforce its control over the colonies. The Anti-Earth Union Group, or AEUG, opposes them. Reconnaissance at Green Noa 2 uncovers the Titans’ dark-colored Gundam Mk-II.'),
      section('Kamille at Green Noa', 'Kamille Bidan starts on Green Noa 1, where a test-flight crash interrupts his detention. The contest over the Titans’ machines pulls him into the AEUG. The original television series follows the Gryps Conflict from that opening, with Gundam ZZ taking up the next period.'),
    ],
    spoiler: {
      warning: 'Read after episode 50 of the original Zeta Gundam TV series.',
      paragraphs: [
        'Kamille drives the Zeta Gundam into Paptimus Scirocco’s mobile suit. Scirocco dies and leaves Kamille gravely impaired. This account follows the original television ending.',
      ],
    },
    related: ['mobile-suit-gundam', 'gundam-universal-century', 'gundam-one-year-war', 'gundam-zz', 'gundam-chars-counterattack'],
    sources: ['gundamZetaSunrise', 'gundamZetaOfficial', 'gundamZetaEpisode1', 'gundamZetaEpisode50', 'gundamMk2Visual', 'gundamZetaWiki'],
  },
  {
    slug: 'gundam-zz', title: 'Mobile Suit Gundam ZZ', category: 'media', era: 'Universal Century', type: 'TV anime',
    aliases: ['Gundam Double Zeta', 'Double Zeta Gundam', 'UC 0088', 'Judau Ashta', 'Shangri-La', 'Argama', 'First Neo Zeon War'],
    summary: 'When the Argama arrives for repairs at the Shangri-La colony, a young salvager named Judau Ashta sees a valuable machine aboard.',
    facts: [['Setting opens', 'U.C. 0088'], ['Original run', '1986–1987'], ['TV episodes', '47']],
    sections: [
      section('Salvage at Shangri-La', 'The AEUG ship Argama needs repairs after the Gryps Conflict and stops at a Side 1 colony. Judau and his friends survive by collecting scrap. They make a plan to steal the Zeta Gundam from the visiting ship, and their contact with the crew pulls them into a wider conflict.'),
      section('Axis and Neo Zeon', 'Haman Karn leads the Axis faction as it takes the name Neo Zeon and moves against the Earth Sphere. The first broadcast episode serves as an introduction and recap. The Shangri-La story opens in episode 2.'),
    ],
    spoiler: {
      warning: 'Read after episode 47 of Gundam ZZ.',
      paragraphs: [
        'Judau pilots the ZZ Gundam against Haman’s white Qubeley in their final duel. Haman refuses Judau’s help as the fight ends and dies.',
      ],
    },
    related: ['gundam-zeta', 'gundam-universal-century', 'gundam-chars-counterattack', 'mobile-suit-gundam'],
    sources: ['gundamZZSunrise', 'gundamZZOfficial', 'gundamZZEpisode2', 'gundamZZEpisode47', 'gundamZZWiki'],
  },
  {
    slug: 'gundam-chars-counterattack', title: 'Mobile Suit Gundam: Char’s Counterattack', category: 'media', era: 'Universal Century', type: 'Animated film',
    aliases: ['Char’s Counterattack', 'CCA', 'UC 0093', 'Londo Bell', 'Neo Zeon', 'RX-93 Nu Gundam', 'ν Gundam'],
    summary: 'Amuro Ray and Char Aznable face each other again as Char leads Neo Zeon against Earth in U.C. 0093.',
    facts: [['Setting', 'U.C. 0093'], ['Japanese release', '1988'], ['Studio', 'Sunrise']],
    sections: [
      section('Char and Londo Bell', 'Char reappears as the leader of Neo Zeon with a plan to force humanity to leave Earth. Amuro serves in Londo Bell, the Federation unit led by Bright Noa. Their conflict takes the rivalry from the first series into a struggle over whether Earth can remain inhabited.'),
      section('Amuro’s ν Gundam', 'Amuro helps design the RX-93 ν Gundam and pilots it in the film. Its distinctive fin funnels are carried in an asymmetric rack. The 1988 animated film follows the Universal Century television run from Mobile Suit Gundam through Zeta and ZZ.'),
    ],
    spoiler: {
      warning: 'Read after the 1988 Char’s Counterattack film.',
      paragraphs: [
        'Char attempts to crash Axis into Earth. Amuro uses the ν Gundam to push against the asteroid, and its psycho-frame resonates as pilots from both sides try to help. The asteroid is diverted. The film leaves Amuro and Char absent in its aftermath.',
      ],
    },
    related: ['mobile-suit-gundam', 'gundam-amuro-ray', 'gundam-char-aznable', 'gundam-zeta', 'gundam-zz', 'gundam-universal-century'],
    sources: ['gundamCCASunrise', 'gundamNuOfficial', 'gundamAxisShock', 'gundamCCAWiki'],
  },
  {
    slug: 'gundam-wing-endless-waltz', title: 'Gundam Wing: Endless Waltz', category: 'media', era: 'After Colony', type: 'Original video animation',
    aliases: ['Endless Waltz', 'AC 196', 'After Colony 196', 'Wing Zero EW', 'Mariemaia', 'Christmas Eve'],
    summary: 'A rebel force led by Mariemaia abducts diplomat Relena on Christmas Eve, bringing the Gundam pilots back into a conflict over After Colony’s peace.',
    facts: [['Setting', 'A.C. 196'], ['Original release', '1997'], ['Original format', 'Three-episode OVA']],
    sections: [
      section('The year after Gundam Wing', 'The Earth Sphere Unified Nation is pursuing disarmament. Several pilots are preparing to dispose of their Gundams when Relena is abducted at colony X18999. Mariemaia’s uprising threatens the settlement the nations had just begun to build.'),
      section('The original OVA and the film', 'The 1997 story first appeared as three episodes. Sunrise expanded and recut it into the 1998 theatrical Special Edition. In the OVA’s designs, Wing Zero has white feather-shaped wings.'),
    ],
    spoiler: {
      warning: 'Read after the third Endless Waltz episode or the end of the Special Edition film.',
      paragraphs: [
        'Heero fires through the shelter where Mariemaia and Relena have been taken. Lady Une saves them from the collapse. Mariemaia turns against Dekim’s plan, and the opposition of ordinary people becomes a force against his attempt to seize power.',
      ],
    },
    related: ['gundam-wing', 'mobile-suit-gundam'],
    sources: ['gundamEWOfficial', 'gundamEWSunrise', 'gundamEWStart', 'gundamEWFinale', 'gundamEWSpecial', 'gundamEWWiki', 'gundamEWOriginalVisual'],
  },
];

const cyberpunk = [
  {
    slug: 'cyberpunk-night-city', title: 'Night City', category: 'lore', era: 'Across the franchise', type: 'Setting',
    aliases: ['Night City lore', 'NC', 'Arasaka', 'megacorporations', 'mercenaries'],
    summary: 'The fictional city shared by the Cyberpunk tabletop games, Cyberpunk 2077, and Edgerunners.',
    facts: [['Setting', 'Near-future California'], ['Featured in', 'Tabletop RPGs, video games, and anime']],
    sections: [
      section('Why the city matters', 'Night City is a place where powerful corporations, independent crews, and residents compete for space and opportunity. A tabletop group can build its own story there. The video game and animated series use the city to follow particular characters and neighborhoods.'),
      section('The city changes with the year', 'Cyberpunk RED shows the city rebuilding in 2045. Cyberpunk 2077 returns to a later version in which technology, commerce, and street life have developed further. Identify the date or the story when reading about a district or faction.'),
    ],
    related: ['cyberpunk-tabletop', 'cyberpunk-red', 'cyberpunk-2077', 'cyberpunk-edgerunners', 'cyberpunk-netrunners', 'cyberpunk-arasaka', 'cyberpunk-fourth-corporate-war', 'cyberpunk-datakrash', 'cyberpunk-2013', 'cyberpunk-2020', 'cyberpunk-phantom-liberty', 'cyberpunk-badlands', 'cyberpunk-aldecaldos'],
    sources: ['cyberTabletop', 'cyberGame', 'cyberMission'],
  },
  {
    slug: 'cyberpunk-tabletop', title: 'Cyberpunk tabletop RPGs', category: 'games', era: 'Early tabletop eras', type: 'Tabletop role-playing games',
    aliases: ['Mike Pondsmith', 'Cyberpunk 2013', 'Cyberpunk 2020', 'R Talsorian', 'pen and paper'],
    summary: 'Mike Pondsmith’s tabletop games established the Dark Future and Night City before the video game adaptations.',
    facts: [['Creator', 'Mike Pondsmith'], ['Publisher', 'R. Talsorian Games'], ['Early eras', 'Cyberpunk 2013 and Cyberpunk 2020']],
    sections: [
      section('The original boxed games', 'Mike Pondsmith’s Cyberpunk first appeared in 1988 with the world set in 2013. The second edition, Cyberpunk 2020, appeared in 1990 and moved the fiction forward to the year in its title. Both provide character roles and a setting where a group creates its own stories.'),
      section('The road to 2077', 'Cyberpunk RED sets its present in 2045, in the long recovery from the Fourth Corporate War. R. Talsorian and CD Projekt Red place the first two editions, RED, and Cyberpunk 2077 on a common timeline. The Edgerunners Mission Kit brings part of the 2070s setting to RED’s tabletop rules.'),
      section('Alternate tabletop settings', 'R. Talsorian places Cyberpunk v3 and Cybergeneration in alternate timelines. The shared timeline used here follows the publisher’s Cyberpunk RED FAQ.'),
    ],
    related: ['cyberpunk-2013', 'cyberpunk-2020', 'cyberpunk-red', 'cyberpunk-night-city', 'cyberpunk-2077', 'cyberpunk-edgerunners', 'cyberpunk-netrunners'],
    sources: ['cyberTabletop', 'cyberTimeline', 'cyberRockerboyIndex', 'cyber2020Preview', 'cyberMissionJacket'],
  },
  {
    slug: 'cyberpunk-red', title: 'Cyberpunk RED', category: 'games', era: 'Time of the Red', type: 'Tabletop role-playing game',
    aliases: ['RED RPG', 'Time of the Red', '2045', 'Edgerunners Mission Kit'],
    summary: 'The tabletop edition set in 2045, between Cyberpunk 2020 and Cyberpunk 2077.',
    facts: [['Setting year', '2045'], ['Original release', 'November 2020'], ['Publisher', 'R. Talsorian Games']],
    sections: [
      section('The Time of the Red', 'Night City is rebuilding after the Fourth Corporate War. Shortages and disruption give value to salvage, supplies, and the people who can provide them. A campaign can follow a small crew while the shape of the city is still changing.'),
      section('Between 2020 and 2077', 'R. Talsorian uses RED to describe the recovery between the second tabletop edition and the era of Cyberpunk 2077. The later Edgerunners Mission Kit uses the RED rules to tell stories in the 2070s.'),
    ],
    related: ['cyberpunk-2020', 'cyberpunk-tabletop', 'cyberpunk-night-city', 'cyberpunk-fourth-corporate-war', 'cyberpunk-edgerunners', 'cyberpunk-2077'],
    sources: ['cyberTimeline', 'cyberRedRulebook', 'cyberRedRelease', 'cyberRedSetting', 'cyberMissionJacket'],
  },
  {
    slug: 'cyberpunk-2077', title: 'Cyberpunk 2077', category: 'games', era: '2077', type: 'Video game RPG',
    aliases: ['CP2077', 'V', 'CD Projekt Red', 'Night City game'],
    summary: 'CD Projekt Red’s role-playing game follows V, a mercenary in Night City.',
    facts: [['Developer', 'CD Projekt Red'], ['Original release', 'December 10, 2020'], ['Setting year', '2077'], ['Main character', 'V']],
    sections: [
      section('Three ways into Night City', 'The Nomad, Street Kid, and Corpo lifepaths give V different introductions and conversations. A Nomad enters from the Badlands. A Street Kid begins with ties to the city’s streets. A Corpo starts inside the corporate world. Each introduces a mercenary’s place in the same city.'),
      section('V’s story', 'Night City places contract work, corporate power, and body modification within a single role-playing story. Players choose V’s appearance, background, and decisions. Outcomes in a particular playthrough follow those choices.'),
      section('Stories around the game', 'Phantom Liberty expands V’s own story in Dogtown. The first Edgerunners story follows David Martinez before V’s game. The original tabletop games and Cyberpunk RED take place in earlier versions of the same world.'),
    ],
    related: ['cyberpunk-night-city', 'cyberpunk-phantom-liberty', 'cyberpunk-edgerunners', 'cyberpunk-tabletop', 'cyberpunk-badlands', 'cyberpunk-aldecaldos'],
    sources: ['cyberGame', 'cyberLaunch', 'cyberLifepaths', 'cyberTimeline', 'cyberMissionJacket'],
  },
  {
    slug: 'cyberpunk-phantom-liberty', title: 'Cyberpunk 2077: Phantom Liberty', category: 'games', era: '2077', type: 'Expansion',
    aliases: ['Phantom Liberty DLC', 'Dogtown', 'Cyberpunk expansion'],
    summary: 'A spy story for V set in Dogtown, a district of Night City.',
    facts: [['Release', 'September 26, 2023'], ['Developer', 'CD Projekt Red'], ['Base game', 'Cyberpunk 2077']],
    sections: [
      section('Behind the walls of Dogtown', 'Dogtown is a walled district ruled by Kurt Hansen. The base game’s mercenary V enters a conflict involving rival interests and the FIA agent Solomon Reed. Its checkpoints and guarded entrances give the district a character of its own.'),
      section('Where to play it', 'The expansion takes place during the events of Cyberpunk 2077. The DLC adds a spy story with choices that shape V’s path through Dogtown.'),
    ],
    spoiler: {
      warning: 'Reveals the opening setup of Phantom Liberty.',
      paragraphs: [
        'The shuttle carrying the president of the New United States is brought down in Dogtown. V is drawn in through a call for help, setting the rescue and the wider political crisis in motion.',
      ],
    },
    related: ['cyberpunk-2077', 'cyberpunk-night-city', 'cyberpunk-edgerunners'],
    sources: ['cyberLiberty', 'cyberLibertyPremiere', 'cyberGame'],
  },
  {
    slug: 'cyberpunk-edgerunners', title: 'Cyberpunk: Edgerunners', category: 'media', era: '2070s', type: 'Anime',
    aliases: ['Edgerunners', 'David Martinez', 'Netflix Cyberpunk'],
    summary: 'An animated anthology that follows crews making their way through Night City.',
    facts: [['First premiere', 'September 13, 2022'], ['First story', '10 episodes'], ['First story lead', 'David Martinez'], ['Setting', 'Night City']],
    sections: [
      section('David’s Night City', 'CD Projekt Red and TRIGGER tell the first story through David Martinez, a teenager who meets a crew of mercenaries. Cyberware opens a way into their life and brings costs he has to weigh. The ten episodes follow David and the people around him.'),
      section('Before V’s story', 'The first anime takes place before Cyberpunk 2077. R. Talsorian’s Edgerunners Mission Kit brings the 2070s into its tabletop rules. The kit’s adventure, The Jacket, falls between the first anime and the game.'),
      section('Edgerunners 2', 'The second ten-episode story premiered on Netflix in October 2026. It follows a new cast in Night City. The illustration on this page depicts the setting of the first story.'),
    ],
    related: ['cyberpunk-night-city', 'cyberpunk-2077', 'cyberpunk-phantom-liberty', 'cyberpunk-red', 'cyberpunk-netrunners'],
    sources: ['cyberAnime', 'cyberEdgerunnersOfficial', 'cyberEdgerunnersPremiere', 'cyberMissionJacket', 'cyberEdgerunners2Release'],
  },
  {
    slug: 'cyberpunk-netrunners', title: 'Netrunners', category: 'lore', era: 'Across the franchise', type: 'Role',
    aliases: ['Netrunner', 'Netrunning', 'cyberdeck', 'the Net', 'net architecture'],
    summary: 'Specialists who work inside the fictional computer networks of the Cyberpunk setting.',
    facts: [['Appears in', 'Tabletop games, Cyberpunk 2077, and Edgerunners'], ['Common equipment', 'Cyberdeck']],
    sections: [
      section('What a netrunner does', 'A netrunner deals in information by entering networked systems using specialized equipment. Some take contracts for a crew or work independently. Others protect the networks and records of an employer.'),
      section('The role changes between works', 'The tabletop rules distinguish what a character can do in a given era, while the video game turns some of the same ideas into abilities and character builds. Episode and quest guides can reveal what individual netrunners are working on.'),
    ],
    related: ['cyberpunk-red', 'cyberpunk-tabletop', 'cyberpunk-2077', 'cyberpunk-edgerunners'],
    sources: ['cyberTabletop', 'cyberCommunity'],
  },
  {
    slug: 'cyberpunk-aesthetic', title: 'Cyberpunk as a genre and aesthetic', category: 'lore', era: 'Across media', type: 'Genre',
    aliases: ['Cyberpunk aesthetic', 'high tech low life', 'Neuromancer', 'Bruce Bethke', 'William Gibson'],
    summary: 'The wider science-fiction movement and visual style behind many stories of technology and urban life.',
    facts: [['Literary movement', '1980s science fiction'], ['Early landmark', 'Neuromancer (1984)'], ['Common themes', 'Technology, identity, and concentrated power']],
    sections: [
      section('The literary roots', 'The Encyclopedia of Science Fiction traces the name to Bruce Bethke’s short story Cyberpunk and identifies William Gibson’s Neuromancer as a defining early novel. The genre often follows people living with the consequences of technologies that powerful institutions control.'),
      section('Visual vocabulary', 'Dense cities, conspicuous advertising, electronic interfaces, and body modification are familiar visual themes. Different works mix those elements in different ways. The Cyberpunk tabletop and video game franchise is one setting within that wider style.'),
    ],
    related: ['cyberpunk-tabletop', 'cyberpunk-night-city', 'cyberpunk-edgerunners', 'cyberpunk-netrunners'],
    sources: ['cyberGenre', 'cyberAesthetic', 'cyberTabletop'],
  },
  {
    slug: 'cyberpunk-datakrash', title: 'DataKrash', category: 'lore', era: 'Fourth Corporate War', type: 'Historical event',
    aliases: ['Data Krash', 'Old NET', 'Rache Bartmoss', 'RABIDS', 'R.A.B.I.D.S.', 'Blackwall'],
    summary: 'The DataKrash left the old NET full of corrupted data and hostile programs. The world of Cyberpunk RED still has to live with what survived.',
    facts: [['In-universe year', '2022'], ['Associated netrunner', 'Rache Bartmoss'], ['Affected network', 'The old global NET']],
    sections: [
      section('The fall of the old NET', 'During the Fourth Corporate War, programs created by Rache Bartmoss spread through the global NET after his death. They destroyed or corrupted data and left much of the network dangerous to enter. The fragments of its old infrastructure remained long after ordinary users lost access.'),
      section('What people use instead', 'In the Time of the Red, communities rely on local data pools and organizations run their own isolated networks. By 2077 the Blackwall separates the usable Net from the old sections where rogue intelligences remain. Its presence makes the collapse part of daily life decades after the first failures.'),
    ],
    related: ['cyberpunk-fourth-corporate-war', 'cyberpunk-netrunners', 'cyberpunk-red', 'cyberpunk-2077', 'cyberpunk-night-city'],
    sources: ['cyberRedRulebook', 'cyberDatakrashWiki'],
  },
  {
    slug: 'cyberpunk-fourth-corporate-war', title: 'Fourth Corporate War', category: 'lore', era: 'Early 2020s', type: 'Historical event',
    aliases: ['4th Corporate War', 'Arasaka versus Militech', 'CINO and OTEC', 'Night City Holocaust', '2023 Night City bombing', 'Time of the Red'],
    summary: 'A corporate dispute became a war between Arasaka and Militech. In 2023 a nuclear blast left Night City’s center in ruins.',
    facts: [['Opening dispute', 'CINO and OTEC, 2021'], ['Major combatants', 'Arasaka and Militech'], ['Night City blast', 'August 20, 2023']],
    sections: [
      section('Two rivals hire private armies', 'CINO and OTEC were rivals in ocean technology, each after the assets of a failed company. CINO took on Arasaka and OTEC took on Militech. The contractors escalated the fight into a conflict far beyond the corporate acquisition that had started it.'),
      section('Night City in the aftermath', 'The 2023 blast destroyed Arasaka Towers, and places that survived changed purpose. R. Talsorian’s account of the Forlorn Hope describes the bar becoming a shelter and a clinic for people displaced and injured by the blast. Cyberpunk RED returns to Night City during its long recovery.'),
    ],
    related: ['cyberpunk-arasaka', 'cyberpunk-datakrash', 'cyberpunk-red', 'cyberpunk-night-city', 'cyberpunk-tabletop'],
    sources: ['cyberHopeHistory', 'cyberRedRulebook', 'cyberFourthWarWiki'],
  },
  {
    slug: 'cyberpunk-arasaka', title: 'Arasaka Corporation', category: 'lore', era: 'Across the franchise', type: 'Faction',
    aliases: ['Arasaka', 'Arasaka Towers', 'Saburo Arasaka', 'Corporate Plaza', 'Arasaka security', 'Arasaka family'],
    summary: 'Arasaka’s towers look over Night City in 2077. The Japanese megacorporation’s power extends from private security to finance and weapons manufacturing.',
    facts: [['Origin', 'Japan'], ['Businesses include', 'Security, banking, and manufacturing'], ['Major rival', 'Militech']],
    sections: [
      section('A corporation and a family', 'Arasaka sells protection and maintains armed forces of its own. Its wealth gives the company influence in governments as well as boardrooms. In stories set around 2077, that authority is closely tied to Saburo Arasaka and his family.'),
      section('The towers across the decades', 'Arasaka fights Militech in the Fourth Corporate War and loses its Night City towers in the 2023 blast. The corporation’s return is visible in the headquarters at Corporate Plaza in 2077. For readers moving between settings, the towers locate two different eras of the city’s history.'),
    ],
    related: ['cyberpunk-fourth-corporate-war', 'cyberpunk-datakrash', 'cyberpunk-night-city', 'cyberpunk-red', 'cyberpunk-2077'],
    sources: ['cyberCorpReport', 'cyberHopeHistory', 'cyber2077Booklet', 'cyberArasakaWiki'],
  },
  {
    slug: 'cyberpunk-badlands', title: 'The Badlands', category: 'lore', era: '2077', type: 'Region',
    aliases: ['Badlands', 'Rocky Ridge', 'Wind Farms', 'Rattlesnake Creek', 'Nomad lifepath'],
    summary: 'Outside Night City, the Badlands stretch through dry washes, abandoned settlements, and utility sites. V’s Nomad opening starts out here in Cyberpunk 2077.',
    facts: [['Game focus', 'Cyberpunk 2077'], ['Landmark', 'Rocky Ridge'], ['Starting path', 'Nomad']],
    sections: [
      section('Outside Night City', 'Rocky Ridge was once a working roadside town. By 2077 its buildings stand empty among open plains and rock formations. Wind farms and views back toward Night City help orient travelers in the desert.'),
      section('Roads through the southern Badlands', 'CD Projekt Red places Rattlesnake Creek beyond the southern solar power station. A dry riverbed runs between rock walls there, one example of the roads and washes that cut through the region.'),
      section('The Nomad opening', 'Choosing V’s Nomad lifepath begins the game outside the city. The route gives the player an early view of the border region, where traveling families such as the Aldecaldos live and work.'),
    ],
    related: ['cyberpunk-2077', 'cyberpunk-night-city', 'cyberpunk-aldecaldos', 'cyberpunk-phantom-liberty'],
    sources: ['cyberBadlandsDistrictGuide', 'cyberBadlandsRoads', 'cyberBadlandsOpening', 'cyberBadlandsTerrainArt', 'cyberBadlandsWiki'],
  },
  {
    slug: 'cyberpunk-aldecaldos', title: 'Aldecaldos', category: 'lore', era: '2077 and tabletop history', type: 'Nomad nation',
    aliases: ['Aldecaldos Nomads', 'Aldecaldo family', 'Juan Aldecaldo', 'Panam Palmer', 'Saul Bright'],
    summary: 'The Aldecaldos are a Nomad nation made up of traveling families. The local family in Cyberpunk 2077 has close ties to Panam Palmer.',
    facts: [['Founder', 'Juan Aldecaldo'], ['Origins', 'Los Angeles in the late 1990s'], ['Local leader in 2077', 'Saul Bright']],
    sections: [
      section('A neighborhood watch becomes a nation', 'The in-game history traces the Aldecaldos back to a neighborhood watch that Juan Aldecaldo organized in Los Angeles. The group grew and moved beyond the city. In 2077 the name applies to a wider nation of traveling families.'),
      section('The family near Night City', 'Saul Bright leads the local Aldecaldo family in Cyberpunk 2077. The family adopted Panam. She works as an independent mercenary when the player first encounters her and still considers the Aldecaldos her people.'),
      section('A dated tabletop location', 'R. Talsorian’s Night City Atlas places an Aldecaldo camp below the Petrochem dam in 2045, during the Cyberpunk RED era. Cyberpunk 2077 introduces its local family decades later.'),
    ],
    related: ['cyberpunk-badlands', 'cyberpunk-2077', 'cyberpunk-red', 'cyberpunk-night-city', 'cyberpunk-tabletop'],
    sources: ['cyberAldecaldosCard', 'cyberSaulGameText', 'cyberGame', 'cyberCityAtlas', 'cyberNomadCampArt', 'cyberAldecaldosWiki'],
  },
  {
    slug: 'cyberpunk-2013', title: 'Cyberpunk 2013', category: 'games', era: 'Early tabletop eras', type: 'Tabletop role-playing game',
    aliases: ['Cyberpunk first edition', 'Cyberpunk 1988', 'View from the Edge', 'Welcome to Night City', 'Rockerboy', 'Mike Pondsmith'],
    summary: 'Mike Pondsmith’s original boxed tabletop game introduced the Dark Future and a version of Night City set in 2013.',
    facts: [['First published', '1988'], ['Setting year', '2013'], ['Publisher', 'R. Talsorian Games']],
    sections: [
      section('The original box', 'The first edition appeared under the title Cyberpunk: The Roleplaying Game of the Dark Future. It contains the player material View from the Edge, the combat booklet Friday Night Firefight, and the setting booklet Welcome to Night City. R. Talsorian uses Cyberpunk 2013 to refer to this first edition in its timeline.'),
      section('Music in the Dark Future', 'The Rockerboy role places performance and street culture near the center of the original setting. Music appears in three of the first box’s six in-world articles. That material introduces the city through what its residents make, play, and listen to.'),
      section('A timeline that kept moving', 'The second edition advances the setting to 2020. R. Talsorian and CD Projekt Red later agreed on a common timeline taking the world forward through Cyberpunk RED and Cyberpunk 2077.'),
    ],
    related: ['cyberpunk-tabletop', 'cyberpunk-2020', 'cyberpunk-night-city', 'cyberpunk-red', 'cyberpunk-2077'],
    sources: ['cyberTimeline', 'cyberRockerboyIndex', 'cyber1988Box', 'cyber2013Wiki'],
  },
  {
    slug: 'cyberpunk-2020', title: 'Cyberpunk 2020', category: 'games', era: 'Early tabletop eras', type: 'Tabletop role-playing game',
    aliases: ['Cyberpunk second edition', 'Cyberpunk 2.0.2.0.', 'Cyberpunk 1990', 'Interlock', 'Solo', 'Rockerboy', 'Night City sourcebook'],
    summary: 'R. Talsorian’s second edition moves the Dark Future to 2020 and gives tabletop crews a closer look at the streets of Night City.',
    facts: [['First published', '1990'], ['Setting year', '2020'], ['Publisher', 'R. Talsorian Games']],
    sections: [
      section('The second edition', 'Mike Pondsmith’s Cyberpunk 2020 further develops the roles a group can take into the city. A Rockerboy uses performance, a Solo specializes in combat, and a Netrunner works through the Net. The rules give players a framework for building their own crew and stories.'),
      section('A city at street level', 'The Night City sourcebook develops the fictional city with maps, transit, gangs, and individual locations. Its material gives a referee ways to build a session around a few streets or follow a crew across town.'),
      section('Before the Time of the Red', 'Cyberpunk 2020 is an earlier era in the shared setting. Cyberpunk RED moves the tabletop present to 2045 and describes how the city rebuilds through the changes that follow the Fourth Corporate War.'),
    ],
    related: ['cyberpunk-tabletop', 'cyberpunk-2013', 'cyberpunk-night-city', 'cyberpunk-red', 'cyberpunk-fourth-corporate-war', 'cyberpunk-netrunners'],
    sources: ['cyber2020Core', 'cyber2020Preview', 'cyber2020NightCity', 'cyberTimeline', 'cyber2020Wiki'],
  },
];

export const franchiseArticles = [
  ...dragonBall.map(article => ({ ...article, franchise: 'dragon-ball' })),
  ...gundam.map(article => ({ ...article, franchise: 'gundam' })),
  ...cyberpunk.map(article => ({ ...article, franchise: 'cyberpunk' })),
];
