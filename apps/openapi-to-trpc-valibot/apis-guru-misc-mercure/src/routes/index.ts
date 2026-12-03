import { initTRPC } from '@trpc/server'
import { wellKnownRouter } from './well-known'

const t = initTRPC.create()

export const appRouter = t.router({ wellKnown: wellKnownRouter })
