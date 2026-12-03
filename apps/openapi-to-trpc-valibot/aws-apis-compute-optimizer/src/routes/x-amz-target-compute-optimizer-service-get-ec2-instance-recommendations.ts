import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetEC2InstanceRecommendationsRequestSchema,
  GetEC2InstanceRecommendationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComputeOptimizerServiceGetEC2InstanceRecommendationsRouter = t.router({
  postXAmzTargetComputeOptimizerServiceGetEC2InstanceRecommendations: t.procedure
    .input(GetEC2InstanceRecommendationsRequestSchema)
    .output(GetEC2InstanceRecommendationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
