import { initTRPC } from '@trpc/server'
import { connectionsRouter } from './connections'

const t = initTRPC.create()

export const appRouter = t.router({ connections: connectionsRouter })
