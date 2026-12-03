import { initTRPC } from '@trpc/server'
import { govidRouter } from './govid'

const t = initTRPC.create()

export const appRouter = t.router({ govid: govidRouter })
