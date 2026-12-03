import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RecommendationsSchema } from '../components'

const t = initTRPC.create()

export const recommendationsRouter = t.router({
  getRecommendationsAnime: t.procedure
    .input(z.object({ page: z.int().exactOptional() }))
    .output(RecommendationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecommendationsManga: t.procedure
    .input(z.object({ page: z.int().exactOptional() }))
    .output(RecommendationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
