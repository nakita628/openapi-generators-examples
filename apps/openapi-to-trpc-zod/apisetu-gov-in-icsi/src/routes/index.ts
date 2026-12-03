import { initTRPC } from '@trpc/server'
import { govidRouter } from './govid'
import { mbcerRouter } from './mbcer'

const t = initTRPC.create()

export const appRouter = t.router({ govid: govidRouter, mbcer: mbcerRouter })
