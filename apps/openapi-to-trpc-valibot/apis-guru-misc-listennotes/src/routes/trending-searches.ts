import { initTRPC, TRPCError } from '@trpc/server'
import { TrendingSearchesResponseSchema } from '../components'

const t = initTRPC.create()

export const trendingSearchesRouter = t.router({
  getTrendingSearches: t.procedure.output(TrendingSearchesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
