import { initTRPC } from '@trpc/server'
import { FeedConnectionsRouter } from './feed-connections'
import { StatementsRouter } from './statements'

const t = initTRPC.create()

export const appRouter = t.router({
  FeedConnections: FeedConnectionsRouter,
  Statements: StatementsRouter,
})
