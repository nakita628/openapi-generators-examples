import { initTRPC } from '@trpc/server'
import { animalRouter } from './animal'
import { astronomicalObjectRouter } from './astronomical-object'
import { bookRouter } from './book'
import { bookCollectionRouter } from './book-collection'
import { bookSeriesRouter } from './book-series'
import { characterRouter } from './character'
import { comicsRouter } from './comics'
import { comicCollectionRouter } from './comic-collection'
import { comicSeriesRouter } from './comic-series'
import { comicStripRouter } from './comic-strip'
import { companyRouter } from './company'
import { conflictRouter } from './conflict'
import { elementRouter } from './element'
import { episodeRouter } from './episode'
import { foodRouter } from './food'
import { literatureRouter } from './literature'
import { locationRouter } from './location'
import { magazineRouter } from './magazine'
import { magazineSeriesRouter } from './magazine-series'
import { materialRouter } from './material'
import { medicalConditionRouter } from './medical-condition'
import { movieRouter } from './movie'
import { occupationRouter } from './occupation'
import { organizationRouter } from './organization'
import { performerRouter } from './performer'
import { seasonRouter } from './season'
import { seriesRouter } from './series'
import { soundtrackRouter } from './soundtrack'
import { spacecraftRouter } from './spacecraft'
import { spacecraftClassRouter } from './spacecraft-class'
import { speciesRouter } from './species'
import { staffRouter } from './staff'
import { technologyRouter } from './technology'
import { titleRouter } from './title'
import { tradingCardRouter } from './trading-card'
import { tradingCardDeckRouter } from './trading-card-deck'
import { tradingCardSetRouter } from './trading-card-set'
import { videoGameRouter } from './video-game'
import { videoReleaseRouter } from './video-release'
import { weaponRouter } from './weapon'

const t = initTRPC.create()

export const appRouter = t.router({
  animal: animalRouter,
  astronomicalObject: astronomicalObjectRouter,
  book: bookRouter,
  bookCollection: bookCollectionRouter,
  bookSeries: bookSeriesRouter,
  character: characterRouter,
  comics: comicsRouter,
  comicCollection: comicCollectionRouter,
  comicSeries: comicSeriesRouter,
  comicStrip: comicStripRouter,
  company: companyRouter,
  conflict: conflictRouter,
  element: elementRouter,
  episode: episodeRouter,
  food: foodRouter,
  literature: literatureRouter,
  location: locationRouter,
  magazine: magazineRouter,
  magazineSeries: magazineSeriesRouter,
  material: materialRouter,
  medicalCondition: medicalConditionRouter,
  movie: movieRouter,
  occupation: occupationRouter,
  organization: organizationRouter,
  performer: performerRouter,
  season: seasonRouter,
  series: seriesRouter,
  soundtrack: soundtrackRouter,
  spacecraft: spacecraftRouter,
  spacecraftClass: spacecraftClassRouter,
  species: speciesRouter,
  staff: staffRouter,
  technology: technologyRouter,
  title: titleRouter,
  tradingCard: tradingCardRouter,
  tradingCardDeck: tradingCardDeckRouter,
  tradingCardSet: tradingCardSetRouter,
  videoGame: videoGameRouter,
  videoRelease: videoReleaseRouter,
  weapon: weaponRouter,
})
