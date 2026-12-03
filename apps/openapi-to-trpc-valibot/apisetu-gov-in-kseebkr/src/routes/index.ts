import { initTRPC } from '@trpc/server'
import { sscerRouter } from './sscer'

const t = initTRPC.create()

export const appRouter = t.router({ sscer: sscerRouter })
