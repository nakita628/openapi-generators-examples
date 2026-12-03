import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetRightsizingRecommendationRequestSchema,
  GetRightsizingRecommendationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceGetRightsizingRecommendationRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceGetRightsizingRecommendation: t.procedure
    .input(GetRightsizingRecommendationRequestSchema)
    .output(GetRightsizingRecommendationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
