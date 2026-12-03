import { initTRPC } from '@trpc/server'
import { oauthRouter } from './oauth'
import { wellKnownRouter } from './well-known'
import { opikRouter } from './opik'
import { v1Router } from './v1'
import { isAliveRouter } from './is-alive'

const t = initTRPC.create()

export const appRouter = t.router({
  oauth: oauthRouter,
  wellKnown: wellKnownRouter,
  opik: opikRouter,
  v1: v1Router,
  isAlive: isAliveRouter,
})
