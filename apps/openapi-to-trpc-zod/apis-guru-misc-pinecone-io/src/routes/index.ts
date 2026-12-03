import { initTRPC } from '@trpc/server'
import { collectionsRouter } from './collections'
import { describeIndexStatsRouter } from './describe-index-stats'
import { indexesRouter } from './indexes'
import { queryRouter } from './query'
import { vectorsRouter } from './vectors'

const t = initTRPC.create()

export const appRouter = t.router({
  collections: collectionsRouter,
  describeIndexStats: describeIndexStatsRouter,
  indexes: indexesRouter,
  query: queryRouter,
  vectors: vectorsRouter,
})
