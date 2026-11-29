import { games } from './games.mjs';
import { world, characters } from './world.mjs';
import { guides } from './guides.mjs';
import { media } from './media.mjs';
import { franchiseArticles } from './franchise-articles.mjs';

export const categories = [
  { slug: 'games', title: 'Games', icon: 'games', description: 'The original games, the G.U. volumes, and newer entries.' },
  { slug: 'characters', title: 'Characters', icon: 'characters', description: 'The people and avatars who shape The World.' },
  { slug: 'lore', title: 'World & lore', icon: 'lore', description: 'Servers, guilds, and the rules of The World.' },
  { slug: 'media', title: 'Anime & media', icon: 'media', description: 'Anime, novels, films, and in-game archives.' },
  { slug: 'guides', title: 'Guides', icon: 'guides', description: 'Play orders, battle tips, and completion checklists.' },
];

const hackArticles = [...games, ...characters, ...world, ...media, ...guides]
  .map(article => ({ ...article, franchise: 'dot-hack' }));
export const articles = [...hackArticles, ...franchiseArticles];

export const releaseTimeline = [
  ['2002', 'The original .hack project launches', 'SIGN begins airing and Infection launches in Japan with the first Liminality episode.', ['original-games', 'sign', 'liminality'], 'history'],
  ['2005', 'frägment arrives on PlayStation 2', 'The network-play spin-off joins the first wave of .hack projects.', ['fragment'], 'history'],
  ['2006–07', 'The G.U. era begins', 'Roots airs in 2006. Rebirth and Reminisce launch in Japan in 2006, followed by Redemption in 2007.', ['roots', 'gu-rebirth', 'gu-reminisce', 'gu-redemption'], 'history'],
  ['2007–08', 'G.U. TRILOGY reaches theaters and home video', 'The CG adaptation begins its Japanese theatrical run in 2007 and reaches home video in 2008.', ['trilogy-film'], 'storyYears'],
  ['2010–11', 'The third phase moves to PSP and anime', 'Link launches on PSP in 2010, followed by Quantum’s first anime volume in 2011.', ['link', 'quantum'], 'history'],
  ['2017', 'Last Recode launches for PC and PS4', 'The G.U. remaster adds Reconnection, a fourth chapter.', ['last-recode', 'gu-reconnection'], 'launch'],
  ['2022', 'Last Recode comes to Nintendo Switch', 'The collection reaches Switch during the franchise’s 20th anniversary year.', ['last-recode'], 'lastRecode'],
  ['2026', 'CyberConnect2 announces Z.E.R.O.', 'The developer reveals a new .hack console game project on its 30th anniversary.', ['zero'], 'zero'],
];

export const storyTimeline = [
  ['2005', 'Pluto’s Kiss', 'A worldwide network failure shuts down communications and leaves ALTIMIT OS central to the recovery.', ['plutos-kiss', 'cyberconnect-corporation'], 'ccCorp'],
  ['Before SIGN', 'Fragment lays the groundwork', 'Harald Hoerwick draws on the Epitaph of Twilight for the network game that precedes The World.', ['fragment-prototype', 'world-origins', 'epitaph-of-twilight'], 'fragmentOrigins'],
  ['2007', 'The World in SIGN', 'The anime’s opening description dates Tsukasa’s story to 2007.', ['sign', 'tsukasa', 'world-origins'], 'sign'],
  ['2010', 'Kite’s story in the original games', 'Bandai Namco dates the original PlayStation 2 storyline to 2010.', ['original-games', 'liminality'], 'series'],
  ['2017', 'The World R:2 in G.U.', 'The return to a rebuilt version of The World is set seven years after the first games.', ['roots', 'the-world-r2', 'last-recode'], 'lastRecode'],
];

export const news = [
  { date: '2026-02-16', title: 'CyberConnect2 announces .hack//Z.E.R.O.', text: 'A new original RPG was revealed for the developer’s 30th anniversary.', article: 'zero', source: 'zero' },
  { date: '2024-10-11', title: 'Dragon Ball: Sparking! Zero launches', text: 'The arena fighter continues the Budokai Tenkaichi line.', article: 'dragon-ball-sparking-zero', source: 'sparkingLaunch' },
  { date: '2024-08-29', title: 'Gundam Breaker 4 releases', text: 'Bandai Namco launches the latest Gunpla action game.', article: 'gundam-breaker-4', source: 'gundamBreakerLaunch' },
  { date: '2023-09-26', title: 'Phantom Liberty releases', text: 'Cyberpunk 2077 adds a spy story set in Dogtown.', article: 'cyberpunk-phantom-liberty', source: 'cyberLiberty' },
  { date: '2022-03-11', title: 'Last Recode launches on Switch', text: 'The remastered collection reached Nintendo Switch in the series’ 20th anniversary year.', article: 'last-recode', source: 'lastRecode' },
  { date: '2017-11-03', title: 'Last Recode launches on PC and PS4', text: 'The release brought together the original G.U. trilogy and a new fourth chapter.', article: 'last-recode', source: 'launch' },
];
