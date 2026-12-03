import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetECSServiceRecommendationsRequestSchema,
  GetECSServiceRecommendationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComputeOptimizerServiceGetECSServiceRecommendationsRouter = t.router({
  postXAmzTargetComputeOptimizerServiceGetECSServiceRecommendations: t.procedure
    .input(Schema.toStandardSchemaV1(GetECSServiceRecommendationsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetECSServiceRecommendationsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
