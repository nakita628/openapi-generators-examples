import { initTRPC } from '@trpc/server'
import { cardsRouter } from './cards'
import { categoriesRouter } from './categories'
import { dexIdsRouter } from './dex-ids'
import { energyTypesRouter } from './energy-types'
import { hpRouter } from './hp'
import { illustratorsRouter } from './illustrators'
import { raritiesRouter } from './rarities'
import { regulationMarksRouter } from './regulation-marks'
import { retreatsRouter } from './retreats'
import { seriesRouter } from './series'
import { setsRouter } from './sets'
import { stagesRouter } from './stages'
import { suffixesRouter } from './suffixes'
import { trainerTypesRouter } from './trainer-types'
import { typesRouter } from './types'
import { variantsRouter } from './variants'

const t = initTRPC.create()

export const appRouter = t.router({
  cards: cardsRouter,
  categories: categoriesRouter,
  dexIds: dexIdsRouter,
  energyTypes: energyTypesRouter,
  hp: hpRouter,
  illustrators: illustratorsRouter,
  rarities: raritiesRouter,
  regulationMarks: regulationMarksRouter,
  retreats: retreatsRouter,
  series: seriesRouter,
  sets: setsRouter,
  stages: stagesRouter,
  suffixes: suffixesRouter,
  trainerTypes: trainerTypesRouter,
  types: typesRouter,
  variants: variantsRouter,
})
