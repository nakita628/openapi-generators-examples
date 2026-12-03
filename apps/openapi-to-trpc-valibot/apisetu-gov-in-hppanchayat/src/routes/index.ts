import { initTRPC } from '@trpc/server'
import { fmcerRouter } from './fmcer'

const t = initTRPC.create()

export const appRouter = t.router({ fmcer: fmcerRouter })
