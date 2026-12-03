import { initTRPC } from '@trpc/server'
import { btcerRouter } from './btcer'
import { ctcerRouter } from './ctcer'
import { dmcerRouter } from './dmcer'
import { dpicrRouter } from './dpicr'
import { dtcerRouter } from './dtcer'
import { incerRouter } from './incer'

const t = initTRPC.create()

export const appRouter = t.router({
  btcer: btcerRouter,
  ctcer: ctcerRouter,
  dmcer: dmcerRouter,
  dpicr: dpicrRouter,
  dtcer: dtcerRouter,
  incer: incerRouter,
})
