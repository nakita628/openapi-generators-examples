import { initTRPC } from '@trpc/server'
import { consumerRouter } from './consumer'

const t = initTRPC.create()

export const appRouter = t.router({ consumer: consumerRouter })
