import { initTRPC } from '@trpc/server'
import { etcerRouter } from './etcer'
import { govidRouter } from './govid'
import { sicerRouter } from './sicer'

const t = initTRPC.create()

export const appRouter = t.router({ etcer: etcerRouter, govid: govidRouter, sicer: sicerRouter })
