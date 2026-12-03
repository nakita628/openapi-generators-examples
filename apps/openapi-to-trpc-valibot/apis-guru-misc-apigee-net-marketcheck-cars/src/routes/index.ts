import { initTRPC } from '@trpc/server'
import { carRouter } from './car'
import { clientRouter } from './client'
import { crmCheckRouter } from './crm-check'
import { dealerRouter } from './dealer'
import { dealersRouter } from './dealers'
import { decodeRouter } from './decode'
import { historyRouter } from './history'
import { imageRouter } from './image'
import { listingRouter } from './listing'
import { mdsRouter } from './mds'
import { popularRouter } from './popular'
import { predictRouter } from './predict'
import { salesRouter } from './sales'
import { searchRouter } from './search'
import { specsRouter } from './specs'
import { statsRouter } from './stats'

const t = initTRPC.create()

export const appRouter = t.router({
  car: carRouter,
  client: clientRouter,
  crmCheck: crmCheckRouter,
  dealer: dealerRouter,
  dealers: dealersRouter,
  decode: decodeRouter,
  history: historyRouter,
  image: imageRouter,
  listing: listingRouter,
  mds: mdsRouter,
  popular: popularRouter,
  predict: predictRouter,
  sales: salesRouter,
  search: searchRouter,
  specs: specsRouter,
  stats: statsRouter,
})
