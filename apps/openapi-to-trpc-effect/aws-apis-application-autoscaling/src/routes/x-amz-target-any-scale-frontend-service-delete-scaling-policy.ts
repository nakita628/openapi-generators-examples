import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteScalingPolicyRequestSchema, DeleteScalingPolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAnyScaleFrontendServiceDeleteScalingPolicyRouter = t.router({
  postXAmzTargetAnyScaleFrontendServiceDeleteScalingPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteScalingPolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteScalingPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
