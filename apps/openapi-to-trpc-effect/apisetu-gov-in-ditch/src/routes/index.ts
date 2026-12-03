import { initTRPC } from '@trpc/server'
import { incerRouter } from './incer'
import { rmcerRouter } from './rmcer'
import { rscerRouter } from './rscer'
import { sicrdRouter } from './sicrd'

const t = initTRPC.create()

export const appRouter = t.router({
  incer: incerRouter,
  rmcer: rmcerRouter,
  rscer: rscerRouter,
  sicrd: sicrdRouter,
})
