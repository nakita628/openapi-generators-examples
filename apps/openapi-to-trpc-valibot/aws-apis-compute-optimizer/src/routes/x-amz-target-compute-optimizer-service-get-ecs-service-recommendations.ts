import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetECSServiceRecommendationsRequestSchema,
  GetECSServiceRecommendationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComputeOptimizerServiceGetECSServiceRecommendationsRouter = t.router({
  postXAmzTargetComputeOptimizerServiceGetECSServiceRecommendations: t.procedure
    .input(GetECSServiceRecommendationsRequestSchema)
    .output(GetECSServiceRecommendationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
