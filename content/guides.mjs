import { section } from './sources.mjs';

export const guides = [
  {
    slug: 'starting-guide', title: 'Where to start with .hack', category: 'guides', era: 'Across the series', type: 'Starting guide',
    aliases: ['beginner', 'first game', 'play order', 'watch order', 'new to .hack', 'spoiler free'],
    summary: 'Three starting points for readers coming from the games, the anime, or Last Recode.',
    facts: [['Modern collection', 'Last Recode'], ['Anime-first route', 'SIGN'], ['Original game route', 'Infection']],
    sections: [
      section('Start with Last Recode', 'Choose Rebirth, then play Reminisce, Redemption, and Reconnection. The games explain what Haseo needs to do as you play. Roots adds backstory if you want more time with the early cast.'),
      section('Start with the anime', 'Watch SIGN for an introduction to The World, then move to Infection. Liminality can be watched one episode alongside each of the four original PS2 volumes.'),
      section('Start with the original games', 'Play Infection, Mutation, Outbreak, and Quarantine in that order. Continue into G.U. after that, or browse the timeline for companion works grouped by release date. Leave the Terminal Disc and retrospective story pages until you are ready for spoilers about earlier entries.'),
    ],
    related: ['last-recode', 'original-games', 'sign', 'roots', 'liminality', 'gu-play-tips'],
    sources: ['history', 'series', 'lastRecode', 'launch'],
  },
  {
    slug: 'gu-play-tips', title: 'G.U. field and battle guide', category: 'guides', era: 'G.U. era', type: 'Gameplay guide',
    aliases: ['combat', 'battle', 'Rengeki', 'Skill Trigger', 'keyboard', 'combat tips', 'minimap'],
    summary: 'A spoiler-free routine for choosing a destination, following the map, and preparing for encounters.',
    facts: [['Applies to', 'G.U. and Last Recode'], ['Start with', 'Rebirth']],
    sections: [
      section('Before you log in', 'Read unread email and check your current objective. Confirm that you have the full set of Area Words and the required party members. If the keyboard layout feels unfamiliar, check the bindings in your edition’s settings.'),
      section('In the field', 'Use the map arrow to check your heading. Follow connected ground around gaps and water and use stairs to change floors. Invite a healer or carry recovery items before leaving town. When a quest marks a destination, follow its path before clearing optional branches.'),
      section('During a fight', 'Normal attacks, Guard, and skill selection are separate actions. Learn the Skill Trigger and watch for the Rengeki cue as Rebirth teaches it. If you are struggling, review armor, recovery supplies, and party behavior before repeating the same encounter.'),
    ],
    related: ['gu-rebirth', 'chaos-gate', 'gu-desktop', 'gu-completion'],
    sources: ['manual', 'walkthrough', 'lastRecode'],
  },
  {
    slug: 'gu-completion', title: 'Last Recode completion guide', category: 'guides', era: 'G.U. era', type: 'Checklist',
    aliases: ['100 percent', '100%', 'achievements', 'trophies', 'Ryu Books', 'side quests', 'missables'],
    summary: 'A spoiler-free checklist for tracking achievements, side activities, and collections across volumes.',
    facts: [['Applies to', 'Last Recode'], ['Tracks', 'Story, achievements, and optional content']],
    sections: [
      section('Choose what to count', 'Platform achievements, an in-game book or collection, and a fully explored save measure different things. Pick the lists you want to finish and keep a record by volume so you can tell which items remain.'),
      section('At each major checkpoint', 'Save into a separate slot. Check unread mail, community posts, the Quest Shop, and the current volume’s in-game records. If you are converting a clear file, keep the earlier save as well as the converted one.'),
      section('When you want exact requirements', 'Check your platform’s achievement list and a guide for your edition. The links below can reveal bosses, locations, and unlocks. Open the guide for your current volume if you want to preserve later surprises.'),
    ],
    related: ['last-recode', 'gu-rebirth', 'gu-reminisce', 'gu-redemption', 'gu-reconnection', 'gu-desktop'],
    sources: ['achievements', 'completion', 'walkthrough', 'walkthrough2', 'walkthrough3', 'walkthrough4'],
  },
];
