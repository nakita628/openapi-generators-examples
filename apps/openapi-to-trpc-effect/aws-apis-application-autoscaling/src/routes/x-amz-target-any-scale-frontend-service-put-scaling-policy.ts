import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutScalingPolicyRequestSchema, PutScalingPolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAnyScaleFrontendServicePutScalingPolicyRouter = t.router({
  postXAmzTargetAnyScaleFrontendServicePutScalingPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(PutScalingPolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(PutScalingPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
