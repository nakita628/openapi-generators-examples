import { initTRPC } from '@trpc/server'
import { ConnectionsRouter } from './connections'

const t = initTRPC.create()

export const appRouter = t.router({ Connections: ConnectionsRouter })
