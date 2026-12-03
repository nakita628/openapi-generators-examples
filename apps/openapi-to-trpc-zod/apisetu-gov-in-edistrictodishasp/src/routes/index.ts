import { initTRPC } from '@trpc/server'
import { egcerRouter } from './egcer'
import { ewcerRouter } from './ewcer'
import { incerRouter } from './incer'
import { lhcerRouter } from './lhcer'
import { obcerRouter } from './obcer'
import { rscerRouter } from './rscer'
import { shcerRouter } from './shcer'

const t = initTRPC.create()

export const appRouter = t.router({
  egcer: egcerRouter,
  ewcer: ewcerRouter,
  incer: incerRouter,
  lhcer: lhcerRouter,
  obcer: obcerRouter,
  rscer: rscerRouter,
  shcer: shcerRouter,
})
