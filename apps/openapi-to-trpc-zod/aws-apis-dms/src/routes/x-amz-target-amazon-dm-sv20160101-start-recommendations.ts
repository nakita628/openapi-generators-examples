import { initTRPC, TRPCError } from '@trpc/server'
import { StartRecommendationsRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101StartRecommendationsRouter = t.router({
  postXAmzTargetAmazonDMSv20160101StartRecommendations: t.procedure
    .input(StartRecommendationsRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
