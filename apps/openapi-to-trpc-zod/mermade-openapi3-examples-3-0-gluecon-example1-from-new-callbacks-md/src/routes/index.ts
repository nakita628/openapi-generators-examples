import { initTRPC } from '@trpc/server'
import { subscribeRouter } from './subscribe'

const t = initTRPC.create()

export const appRouter = t.router({ subscribe: subscribeRouter })
