import { initTRPC } from '@trpc/server'
import { dgcerRouter } from './dgcer'

const t = initTRPC.create()

export const appRouter = t.router({ dgcer: dgcerRouter })
