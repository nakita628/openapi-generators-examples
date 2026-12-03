import { initTRPC } from '@trpc/server'
import { botsRouter } from './bots'

const t = initTRPC.create()

export const appRouter = t.router({ bots: botsRouter })
