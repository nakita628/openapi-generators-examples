import { initTRPC, TRPCError } from '@trpc/server'
import {
  BatchStartRecommendationsRequestSchema,
  BatchStartRecommendationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101BatchStartRecommendationsRouter = t.router({
  postXAmzTargetAmazonDMSv20160101BatchStartRecommendations: t.procedure
    .input(BatchStartRecommendationsRequestSchema)
    .output(BatchStartRecommendationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
