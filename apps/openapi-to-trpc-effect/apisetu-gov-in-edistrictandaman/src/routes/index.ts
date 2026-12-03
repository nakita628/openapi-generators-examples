import { initTRPC } from '@trpc/server'
import { brlcsRouter } from './brlcs'
import { dpcerRouter } from './dpcer'
import { fmcerRouter } from './fmcer'
import { incerRouter } from './incer'
import { lccepRouter } from './lccep'
import { ndcerRouter } from './ndcer'
import { obcerRouter } from './obcer'
import { rmcerRouter } from './rmcer'
import { rscerRouter } from './rscer'
import { rucerRouter } from './rucer'
import { sicrdRouter } from './sicrd'
import { vlcerRouter } from './vlcer'

const t = initTRPC.create()

export const appRouter = t.router({
  brlcs: brlcsRouter,
  dpcer: dpcerRouter,
  fmcer: fmcerRouter,
  incer: incerRouter,
  lccep: lccepRouter,
  ndcer: ndcerRouter,
  obcer: obcerRouter,
  rmcer: rmcerRouter,
  rscer: rscerRouter,
  rucer: rucerRouter,
  sicrd: sicrdRouter,
  vlcer: vlcerRouter,
})
