import { initTRPC } from '@trpc/server'
import { nbcerRouter } from './nbcer'

const t = initTRPC.create()

export const appRouter = t.router({ nbcer: nbcerRouter })
