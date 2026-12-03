import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteScalingPlanRequestSchema, DeleteScalingPlanResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAnyScaleScalingPlannerFrontendServiceDeleteScalingPlanRouter = t.router({
  postXAmzTargetAnyScaleScalingPlannerFrontendServiceDeleteScalingPlan: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteScalingPlanRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteScalingPlanResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
