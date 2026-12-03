import { initTRPC } from '@trpc/server'
import { govidRouter } from './govid'
import { phcerRouter } from './phcer'

const t = initTRPC.create()

export const appRouter = t.router({ govid: govidRouter, phcer: phcerRouter })
