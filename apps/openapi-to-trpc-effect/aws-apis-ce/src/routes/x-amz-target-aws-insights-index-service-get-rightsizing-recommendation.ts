import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetRightsizingRecommendationRequestSchema,
  GetRightsizingRecommendationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceGetRightsizingRecommendationRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceGetRightsizingRecommendation: t.procedure
    .input(Schema.toStandardSchemaV1(GetRightsizingRecommendationRequestSchema))
    .output(Schema.toStandardSchemaV1(GetRightsizingRecommendationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
