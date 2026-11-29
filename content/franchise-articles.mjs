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
    ],
    related: ['dragon-balls', 'dragon-ball-anime', 'dragon-ball-z-kai', 'dragon-ball-super', 'dragon-ball-emperor-pilaf', 'dragon-ball-red-ribbon-army', 'dragon-ball-korin-tower'],
    sources: ['dragonOfficial', 'dragonManga'],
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
    facts: [['Studio', 'Toei Animation'], ['Japanese debut', '1986'], ['Continued by', 'Dragon Ball Z']],
    sections: [
      section('What it covers', 'The series opens with the Dragon Ball hunt and spends time on the people Goku meets along the way. Training and tournaments become recurring parts of the story as he studies martial arts and faces new rivals.'),
      section('Where to go next', 'Dragon Ball Z continues the animated story with an older Goku. Read the original manga for a route through the same broad story in Toriyama’s original format.'),
    ],
    related: ['dragon-ball-manga', 'dragon-balls', 'dragon-ball-z-kai'],
    sources: ['dragonOfficial', 'dragonAnime', 'dragonCommunityHome'],
  },
  {
    slug: 'dragon-ball-z-kai', title: 'Dragon Ball Z and Dragon Ball Z Kai', category: 'media', era: 'Z era', type: 'TV anime',
    aliases: ['DBZ', 'Dragon Ball Kai', 'Dragon Ball Z Kai', 'Saiyan Saga'],
    summary: 'Two television versions of the later adventures adapted from Toriyama’s original manga.',
    facts: [['Dragon Ball Z debut', '1989'], ['Kai original Japanese debut', '2009'], ['Studio', 'Toei Animation']],
    sections: [
      section('Where the story starts', 'Z follows the original anime and picks up with Goku as an adult. Its opening introduces foes from beyond Earth and gives the next generation of characters a greater role.'),
      section('Choosing an edition', 'Kai revisits the Z narrative with updated presentation and tightened editing. Reference guides should identify which cut they use, because episode numbers and pacing change between editions.'),
    ],
    related: ['dragon-ball-anime', 'dragon-ball-manga', 'dragon-ball-super', 'dragon-ball-sparking-zero'],
    sources: ['dragonAnime', 'dragonKai', 'dragonManga'],
  },
  {
    slug: 'dragon-ball-super', title: 'Dragon Ball Super', category: 'media', era: 'Super era', type: 'TV anime and manga',
    aliases: ['DBS', 'Beerus', 'Whis', 'Super manga'],
    summary: 'A continuation of Goku’s adventures that expands the setting to multiple universes.',
    facts: [['TV debut', '2015'], ['Anime studio', 'Toei Animation'], ['Also published as', 'Manga']],
    sections: [
      section('Opening premise', 'The series begins with the arrival of Beerus, a god of destruction, and his companion Whis. Their arrival introduces a wider cosmology and different kinds of opponents.'),
      section('Anime and print', 'Dragon Ball Super has both a television series and a manga. Identify the medium when looking up a particular event or reading order. Familiarity with the original manga or Z provides context for the returning cast.'),
    ],
    related: ['dragon-ball-z-kai', 'dragon-ball-manga', 'dragon-balls', 'dragon-ball-sparking-zero'],
    sources: ['dragonSuper', 'dragonOfficial', 'dragonManga'],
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
    related: ['gundam-universal-century', 'gundam-one-year-war', 'gundam-rx-78-2', 'gundam-wing', 'gundam-side-7', 'gundam-white-base', 'gundam-zeon'],
    sources: ['gundamOriginal', 'gundamOfficial', 'gundamEpisode10', 'gundamEpisode19', 'gundamEpisode29', 'gundamEpisode41', 'gundamEpisode43', 'gundamFinale'],
  },
  {
    slug: 'gundam-universal-century', title: 'Universal Century', category: 'lore', era: 'Universal Century', type: 'Continuity',
    aliases: ['UC', 'U.C.', 'Gundam timeline', 'space colonies'],
    summary: 'Gundam’s original continuity connects stories about Earth, space colonies, and successive wars.',
    facts: [['Introduced in', 'Mobile Suit Gundam'], ['Initial story year', 'U.C. 0079']],
    sections: [
      section('How the dates work', 'Universal Century is the in-universe calendar shared by the original show and many later Gundam works. The year in a title or synopsis places that work in the fiction. Its production date gives the order in which viewers encountered it.'),
      section('Where to begin', 'Start with the 1979 Mobile Suit Gundam to see the One Year War as first presented. After Colony and Ad Stella use their own settings, so titles in those eras can be watched on their own terms.'),
    ],
    related: ['mobile-suit-gundam', 'gundam-one-year-war', 'gundam-rx-78-2', 'gundam-wing', 'gundam-witch-from-mercury'],
    sources: ['gundamOfficial', 'gundamHistory'],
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
    sources: ['gundamOriginal', 'gundamHistory', 'gundamCommunity'],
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
    sources: ['gundamOriginal', 'gundamHistory', 'gundamSuitCommunity'],
  },
  {
    slug: 'gundam-wing', title: 'Mobile Suit Gundam Wing', category: 'media', era: 'After Colony', type: 'TV anime',
    aliases: ['Gundam Wing', 'AC 195', 'Operation Meteor', 'After Colony'],
    summary: 'Five pilots bring Gundams to Earth during a conflict over the independence of space colonies.',
    facts: [['Japanese debut', '1995'], ['Episodes', '49'], ['Setting', 'After Colony 195']],
    sections: [
      section('Operation Meteor', 'The story opens with fighters from the space colonies sending Gundams to Earth. The five pilots take different approaches to their mission as the colonies’ struggle grows.'),
      section('A separate entry point', 'Wing introduces its own politics and calendar. Begin with the television series to meet its pilots and see how their missions intersect. Sunrise also lists edited OVA versions of the television series under Operation Meteor.'),
    ],
    related: ['gundam-universal-century', 'gundam-witch-from-mercury', 'gundam-breaker-4'],
    sources: ['gundamWing', 'gundamOfficial'],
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
    sources: ['gundamWitch', 'gundamOfficial'],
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
    sources: ['gundamOriginal', 'gundamEpisode1', 'gundamWhiteBaseWiki'],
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
    related: ['cyberpunk-tabletop', 'cyberpunk-red', 'cyberpunk-2077', 'cyberpunk-edgerunners', 'cyberpunk-netrunners', 'cyberpunk-arasaka', 'cyberpunk-fourth-corporate-war', 'cyberpunk-datakrash'],
    sources: ['cyberTabletop', 'cyberGame', 'cyberMission'],
  },
  {
    slug: 'cyberpunk-tabletop', title: 'Cyberpunk tabletop RPGs', category: 'games', era: 'Early tabletop eras', type: 'Tabletop role-playing games',
    aliases: ['Mike Pondsmith', 'Cyberpunk 2013', 'Cyberpunk 2020', 'R Talsorian', 'pen and paper'],
    summary: 'Mike Pondsmith’s tabletop games established the Dark Future and Night City before the video game adaptations.',
    facts: [['Creator', 'Mike Pondsmith'], ['Publisher', 'R. Talsorian Games'], ['Early eras', 'Cyberpunk 2013 and Cyberpunk 2020']],
    sections: [
      section('The original format', 'Players create characters with roles and take part in stories run by a game master. The tabletop books develop a future shaped by corporations, street crews, and technology that changes the way people work and live.'),
      section('A shared history', 'R. Talsorian describes a timeline linking the early tabletop eras to Cyberpunk RED and Cyberpunk 2077. Each work uses different rules or a different format, and the fictional history gives them a common setting.'),
    ],
    related: ['cyberpunk-red', 'cyberpunk-night-city', 'cyberpunk-netrunners', 'cyberpunk-2077'],
    sources: ['cyberTabletop', 'cyberTimeline'],
  },
  {
    slug: 'cyberpunk-red', title: 'Cyberpunk RED', category: 'games', era: 'Time of the Red', type: 'Tabletop role-playing game',
    aliases: ['RED RPG', 'Time of the Red', '2045', 'Edgerunners Mission Kit'],
    summary: 'The tabletop edition set in 2045, between Cyberpunk 2020 and Cyberpunk 2077.',
    facts: [['Setting year', '2045'], ['Publisher', 'R. Talsorian Games'], ['Format', 'Tabletop RPG']],
    sections: [
      section('The Time of the Red', 'The setting is still recovering from corporate conflict. Night City offers work and opportunity alongside shortages and disruption, giving a tabletop campaign reasons to focus on the neighborhoods and people keeping the city going.'),
      section('Rules and adaptations', 'The RED rules also power the Edgerunners Mission Kit. That box adapts the tabletop system for a later period and for the city shown in the animated series.'),
    ],
    related: ['cyberpunk-tabletop', 'cyberpunk-night-city', 'cyberpunk-edgerunners', 'cyberpunk-netrunners'],
    sources: ['cyberTabletop', 'cyberTimeline', 'cyberMission'],
  },
  {
    slug: 'cyberpunk-2077', title: 'Cyberpunk 2077', category: 'games', era: '2077', type: 'Video game RPG',
    aliases: ['CP2077', 'V', 'CD Projekt Red', 'Night City game'],
    summary: 'CD Projekt Red’s role-playing game follows V, a mercenary in Night City.',
    facts: [['Developer', 'CD Projekt Red'], ['Original release', 'December 2020'], ['Main character', 'V']],
    sections: [
      section('Starting in the city', 'Create V and choose a lifepath for the opening. The game then follows a mercenary taking jobs and dealing with the consequences of the people, technology, and organizations encountered around Night City.'),
      section('Related stories', 'Phantom Liberty is the expansion to V’s game. Edgerunners tells other stories about the same city. The tabletop games supply earlier eras and the basis for much of the setting.'),
    ],
    related: ['cyberpunk-night-city', 'cyberpunk-phantom-liberty', 'cyberpunk-edgerunners', 'cyberpunk-tabletop'],
    sources: ['cyberGame', 'cyberLaunch', 'cyberTimeline'],
  },
  {
    slug: 'cyberpunk-phantom-liberty', title: 'Cyberpunk 2077: Phantom Liberty', category: 'games', era: '2077', type: 'Expansion',
    aliases: ['Phantom Liberty DLC', 'Dogtown', 'Cyberpunk expansion'],
    summary: 'A spy story for V set in Dogtown, a district of Night City.',
    facts: [['Released', 'September 2023'], ['Developer', 'CD Projekt Red'], ['Base game', 'Cyberpunk 2077']],
    sections: [
      section('Where it takes place', 'Dogtown gives the expansion its own area to explore. The story introduces competing interests and espionage inside a district under the control of a local armed faction.'),
      section('How it fits the game', 'Phantom Liberty expands V’s story within Cyberpunk 2077. The official release note describes its opening situation and characters, so read it when you are ready to learn the expansion’s premise in more detail.'),
    ],
    related: ['cyberpunk-2077', 'cyberpunk-night-city', 'cyberpunk-edgerunners'],
    sources: ['cyberLiberty', 'cyberGame'],
  },
  {
    slug: 'cyberpunk-edgerunners', title: 'Cyberpunk: Edgerunners', category: 'media', era: '2070s', type: 'Anime',
    aliases: ['Edgerunners', 'David Martinez', 'Netflix Cyberpunk'],
    summary: 'An animated anthology that follows crews making their way through Night City.',
    facts: [['First season', '2022'], ['First season lead', 'David Martinez'], ['Setting', 'Night City']],
    sections: [
      section('The first story', 'David Martinez encounters a crew that takes jobs on the edges of Night City’s corporate system. The story follows him as the possibilities offered by cyberware run up against the cost of depending on it.'),
      section('How it connects', 'Edgerunners uses the setting of Cyberpunk 2077 with a different group of characters. It can be watched on its own. The Edgerunners Mission Kit lets a tabletop group play in the period shown by the anime.'),
    ],
    related: ['cyberpunk-night-city', 'cyberpunk-2077', 'cyberpunk-red', 'cyberpunk-netrunners'],
    sources: ['cyberAnime', 'cyberMission', 'cyberGame'],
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
];

export const franchiseArticles = [
  ...dragonBall.map(article => ({ ...article, franchise: 'dragon-ball' })),
  ...gundam.map(article => ({ ...article, franchise: 'gundam' })),
  ...cyberpunk.map(article => ({ ...article, franchise: 'cyberpunk' })),
];
