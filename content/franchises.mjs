export const franchises = [
  {
    slug: 'dragon-ball', title: 'Dragon Ball', kicker: 'Manga, anime & games',
    landingArtAlt: 'The Four-Star Dragon Ball on a rocky shore overlooking Kame House',
    description: 'Goku’s adventures, the rules of the Dragon Balls, and the games inspired by Akira Toriyama’s series.',
    start: 'dragon-ball-manga',
    featured: ['dragon-ball-manga', 'dragon-balls', 'dragon-ball-z-kai', 'dragon-ball-sparking-zero'],
    timeline: [
      ['1984', 'Dragon Ball begins in Weekly Shonen Jump', 'Akira Toriyama introduces Goku and Bulma in the original manga.', ['dragon-ball-manga'], 'dragonOfficial'],
      ['1986–89', 'The original anime and Dragon Ball Z debut', 'Toei begins televising the early adventures in 1986. Dragon Ball Z follows in 1989.', ['dragon-ball-anime', 'dragon-ball-z-kai'], 'dragonAnime'],
      ['2015', 'Dragon Ball Super debuts', 'The television series opens a new chapter with Beerus and Whis.', ['dragon-ball-super'], 'dragonSuper'],
      ['2024', 'A new anime and a return to arena battles', 'DAIMA and Sparking! Zero debut during the manga’s anniversary year.', ['dragon-ball-daima', 'dragon-ball-sparking-zero'], 'dragonDaima'],
    ],
  },
  {
    slug: 'gundam', title: 'Gundam', kicker: 'Anime, timelines & games',
    landingArtAlt: 'The RX-78-2 Gundam standing in an orbital hangar with Earth behind it',
    description: 'The Universal Century, standalone Gundam timelines, and the machines that connect the franchise.',
    start: 'mobile-suit-gundam',
    featured: ['mobile-suit-gundam', 'gundam-universal-century', 'gundam-witch-from-mercury', 'gundam-breaker-4'],
    timeline: [
      ['1979', 'Mobile Suit Gundam debuts', 'Sunrise’s original TV series introduces the Universal Century and the One Year War.', ['mobile-suit-gundam', 'gundam-one-year-war'], 'gundamOriginal'],
      ['1995', 'Gundam Wing opens a new timeline', 'Operation Meteor begins in the After Colony setting.', ['gundam-wing'], 'gundamWing'],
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
    timeline: [
      ['2013–20', 'The early tabletop settings', 'R. Talsorian connects the original tabletop setting and the later Cyberpunk 2020 era.', ['cyberpunk-tabletop'], 'cyberTimeline'],
      ['2045', 'The Time of the Red', 'Cyberpunk RED explores a recovering city in the aftermath of corporate warfare.', ['cyberpunk-red', 'cyberpunk-night-city'], 'cyberTabletop'],
      ['2070s', 'Night City in the game and anime', '2077 and Edgerunners revisit the city with different protagonists and stories.', ['cyberpunk-2077', 'cyberpunk-edgerunners'], 'cyberGame'],
    ],
  },
];
