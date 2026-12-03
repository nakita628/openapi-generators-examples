import { initTRPC } from '@trpc/server'
import { trcerRouter } from './trcer'

const t = initTRPC.create()

export const appRouter = t.router({ trcer: trcerRouter })
