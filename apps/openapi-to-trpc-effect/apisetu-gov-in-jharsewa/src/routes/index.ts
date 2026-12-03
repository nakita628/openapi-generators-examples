import { initTRPC } from '@trpc/server'
import { btcerRouter } from './btcer'
import { ctcerRouter } from './ctcer'
import { dtcerRouter } from './dtcer'
import { ewcerRouter } from './ewcer'
import { incerRouter } from './incer'
import { rmcerRouter } from './rmcer'
import { rscerRouter } from './rscer'

const t = initTRPC.create()

export const appRouter = t.router({
  btcer: btcerRouter,
  ctcer: ctcerRouter,
  dtcer: dtcerRouter,
  ewcer: ewcerRouter,
  incer: incerRouter,
  rmcer: rmcerRouter,
  rscer: rscerRouter,
})
