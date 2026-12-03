import { initTRPC } from '@trpc/server'
import { pancrRouter } from './pancr'

const t = initTRPC.create()

export const appRouter = t.router({ pancr: pancrRouter })
