export const franchises = [
  {
    slug: 'dragon-ball', title: 'Dragon Ball', kicker: 'Manga, anime & games',
    landingArtAlt: 'The Four-Star Dragon Ball on a rocky shore overlooking Kame House',
    description: 'Goku’s adventures, the rules of the Dragon Balls, and the games inspired by Akira Toriyama’s series.',
    start: 'dragon-ball-manga',
    featured: ['dragon-ball-manga', 'dragon-balls', 'dragon-ball-z-kai', 'dragon-ball-sparking-zero'],
    readingPaths: [
      {
        title: 'Dragon Ball',
        description: 'Goku’s first search, his training, and the original tournaments.',
        entries: ['dragon-ball-manga', 'dragon-ball-anime', 'dragon-ball-emperor-pilaf', 'dragon-ball-world-martial-arts-tournament', 'dragon-ball-red-ribbon-army', 'dragon-ball-fortuneteller-baba', 'dragon-ball-king-piccolo', 'dragon-ball-capsule-corporation'],
      },
      {
        title: 'Dragon Ball Z',
        description: 'The four major story arcs from the original manga’s Z era.',
        entries: ['dragon-ball-z-kai', 'dragon-ball-saiyan-arc', 'dragon-ball-namek-frieza-arc', 'dragon-ball-androids-cell-arc', 'dragon-ball-majin-buu-arc'],
      },
      {
        title: 'Dragon Ball Super',
        description: 'The original TV run, the manga, and the later films.',
        entries: ['dragon-ball-super', 'dragon-ball-super-manga', 'dragon-ball-super-broly', 'dragon-ball-super-super-hero'],
      },
    ],
    timeline: [
      ['1984', 'Dragon Ball begins in Weekly Shonen Jump', 'Akira Toriyama introduces Goku and Bulma in the original manga.', ['dragon-ball-manga'], 'dragonOfficial'],
      ['1986–89', 'The original anime and Dragon Ball Z debut', 'Toei begins televising the early adventures in 1986. Dragon Ball Z follows in 1989.', ['dragon-ball-anime', 'dragon-ball-z-kai'], 'dragonAnime'],
      ['2015', 'Dragon Ball Super debuts', 'The television series opens a new chapter with Beerus and Whis.', ['dragon-ball-super'], 'dragonSuper'],
      ['2018', 'Dragon Ball Super: Broly reaches theaters', 'The film follows the Tournament of Power.', ['dragon-ball-super-broly'], 'dragonBrolyFilm'],
      ['2022', 'Dragon Ball Super: Super Hero reaches theaters', 'Piccolo and Gohan lead the animated film.', ['dragon-ball-super-super-hero'], 'dragonSuperHeroFilm'],
      ['2024', 'A new anime and a return to arena battles', 'DAIMA and Sparking! Zero debut during the manga’s anniversary year.', ['dragon-ball-daima', 'dragon-ball-sparking-zero'], 'dragonDaima'],
    ],
  },
  {
    slug: 'gundam', title: 'Gundam', kicker: 'Anime, timelines & games',
    landingArtAlt: 'The RX-78-2 Gundam standing in an orbital hangar with Earth behind it',
    description: 'The Universal Century, standalone Gundam timelines, and the machines that connect the franchise.',
    start: 'mobile-suit-gundam',
    featured: ['mobile-suit-gundam', 'gundam-universal-century', 'gundam-witch-from-mercury', 'gundam-breaker-4'],
    readingPaths: [
      {
        title: 'Universal Century',
        description: 'Start with the 1979 series and follow the original television and film sequence.',
        entries: ['mobile-suit-gundam', 'gundam-universal-century', 'gundam-one-year-war', 'gundam-amuro-ray', 'gundam-char-aznable', 'gundam-zeta', 'gundam-zz', 'gundam-chars-counterattack'],
      },
      {
        title: 'After Colony',
        description: 'Follow Gundam Wing from Operation Meteor to Endless Waltz.',
        entries: ['gundam-wing', 'gundam-wing-endless-waltz'],
      },
    ],
    timeline: [
      ['1979', 'Mobile Suit Gundam debuts', 'Sunrise’s original TV series introduces the Universal Century and the One Year War.', ['mobile-suit-gundam', 'gundam-one-year-war'], 'gundamOriginal'],
      ['1985', 'The Universal Century returns in Zeta Gundam', 'The television series introduces the Gryps Conflict and Kamille Bidan.', ['gundam-zeta'], 'gundamZetaSunrise'],
      ['1986', 'Gundam ZZ begins', 'The TV story follows Judau Ashta from the Shangri-La colony.', ['gundam-zz'], 'gundamZZSunrise'],
      ['1988', 'Char’s Counterattack reaches theaters', 'The film returns to Amuro and Char in U.C. 0093.', ['gundam-chars-counterattack'], 'gundamCCASunrise'],
      ['1995', 'Gundam Wing opens a new timeline', 'Operation Meteor begins in the After Colony setting.', ['gundam-wing'], 'gundamWing'],
      ['1997', 'Endless Waltz continues After Colony', 'The three-episode OVA takes the story to A.C. 196.', ['gundam-wing-endless-waltz'], 'gundamEWSunrise'],
      ['2022', 'The Witch from Mercury premieres', 'The television series introduces the Ad Stella setting.', ['gundam-witch-from-mercury'], 'gundamWitch'],
      ['2024', 'Gundam Breaker 4 releases', 'The game lets players build and battle with custom Gunpla from across the franchise.', ['gundam-breaker-4'], 'gundamBreakerLaunch'],
    ],
  },
  {
    slug: 'dot-hack', title: '.hack', kicker: 'Games, anime & lore',
    landingArtAlt: 'A blue Chaos Gate above a stone platform in a violet cloister',
    description: 'The creation of The World, the original Project .hack stories, and the G.U. playthrough guides.',
    start: 'starting-guide',
    featured: ['world-origins', 'last-recode', 'project-dot-hack', 'sign'],
  },
  {
    slug: 'cyberpunk', title: 'Cyberpunk', kicker: 'Tabletop RPGs, anime & games',
    landingArtAlt: 'Night City’s skyline at dusk, seen from a rocky Badlands overlook beside a Nomad truck',
    description: 'Night City across the tabletop games, Cyberpunk 2077, and the Edgerunners anime.',
    start: 'cyberpunk-night-city',
    featured: ['cyberpunk-night-city', 'cyberpunk-2077', 'cyberpunk-edgerunners', 'cyberpunk-red'],
    readingPaths: [
      {
        title: 'Tabletop origins',
        description: 'Mike Pondsmith’s first two editions and Night City’s recovery in Cyberpunk RED.',
        entries: ['cyberpunk-tabletop', 'cyberpunk-2013', 'cyberpunk-2020', 'cyberpunk-red'],
      },
      {
        title: 'Night City in the 2070s',
        description: 'David’s story, V’s game and expansion, and the places beyond the city limits.',
        entries: ['cyberpunk-edgerunners', 'cyberpunk-2077', 'cyberpunk-phantom-liberty', 'cyberpunk-night-city', 'cyberpunk-badlands', 'cyberpunk-aldecaldos'],
      },
    ],
    timeline: [
      ['2013', 'The original tabletop setting', 'Mike Pondsmith’s 1988 boxed game introduces the Dark Future.', ['cyberpunk-2013'], 'cyberTimeline'],
      ['2020', 'The second tabletop setting', 'Cyberpunk 2020 brings the timeline forward with a second edition.', ['cyberpunk-2020'], 'cyber2020Core'],
      ['2045', 'The Time of the Red', 'Cyberpunk RED explores a recovering city in the aftermath of corporate warfare.', ['cyberpunk-red', 'cyberpunk-night-city'], 'cyberTabletop'],
      ['2070s', 'Night City in the game and anime', '2077 and Edgerunners revisit the city with different protagonists and stories.', ['cyberpunk-edgerunners', 'cyberpunk-2077', 'cyberpunk-phantom-liberty'], 'cyberTimeline'],
    ],
  },
];
