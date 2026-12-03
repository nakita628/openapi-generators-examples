import { initTRPC } from '@trpc/server'
import { opinionsRouter } from './opinions'

const t = initTRPC.create()

export const appRouter = t.router({ opinions: opinionsRouter })
