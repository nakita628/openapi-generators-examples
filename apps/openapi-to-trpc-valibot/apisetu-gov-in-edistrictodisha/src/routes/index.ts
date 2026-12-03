import { initTRPC } from '@trpc/server'
import { ctcerRouter } from './ctcer'
import { ewcerRouter } from './ewcer'
import { lhcerRouter } from './lhcer'
import { obcerRouter } from './obcer'
import { ror1bRouter } from './ror1b'
import { slcerRouter } from './slcer'

const t = initTRPC.create()

export const appRouter = t.router({
  ctcer: ctcerRouter,
  ewcer: ewcerRouter,
  lhcer: lhcerRouter,
  obcer: obcerRouter,
  ror1b: ror1bRouter,
  slcer: slcerRouter,
})
