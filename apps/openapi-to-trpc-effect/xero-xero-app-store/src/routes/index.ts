import { initTRPC } from '@trpc/server'
import { subscriptionsRouter } from './subscriptions'

const t = initTRPC.create()

export const appRouter = t.router({ subscriptions: subscriptionsRouter })
