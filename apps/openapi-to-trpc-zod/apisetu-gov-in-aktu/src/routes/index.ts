import { initTRPC } from '@trpc/server'
import { dgcerRouter } from './dgcer'
import { dgmstRouter } from './dgmst'

const t = initTRPC.create()

export const appRouter = t.router({ dgcer: dgcerRouter, dgmst: dgmstRouter })
