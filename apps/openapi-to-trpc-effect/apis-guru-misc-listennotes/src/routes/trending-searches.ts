import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TrendingSearchesResponseSchema } from '../components'

const t = initTRPC.create()

export const trendingSearchesRouter = t.router({
  getTrendingSearches: t.procedure
    .output(Schema.toStandardSchemaV1(TrendingSearchesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
