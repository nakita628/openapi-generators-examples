import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetEC2InstanceRecommendationsRequestSchema,
  GetEC2InstanceRecommendationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComputeOptimizerServiceGetEC2InstanceRecommendationsRouter = t.router({
  postXAmzTargetComputeOptimizerServiceGetEC2InstanceRecommendations: t.procedure
    .input(Schema.toStandardSchemaV1(GetEC2InstanceRecommendationsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetEC2InstanceRecommendationsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
