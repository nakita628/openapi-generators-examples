import { initTRPC } from '@trpc/server'
import { ndcerRouter } from './ndcer'

const t = initTRPC.create()

export const appRouter = t.router({ ndcer: ndcerRouter })
