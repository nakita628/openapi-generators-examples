import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteScalingPolicyRequestSchema, DeleteScalingPolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAnyScaleFrontendServiceDeleteScalingPolicyRouter = t.router({
  postXAmzTargetAnyScaleFrontendServiceDeleteScalingPolicy: t.procedure
    .input(DeleteScalingPolicyRequestSchema)
    .output(DeleteScalingPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
