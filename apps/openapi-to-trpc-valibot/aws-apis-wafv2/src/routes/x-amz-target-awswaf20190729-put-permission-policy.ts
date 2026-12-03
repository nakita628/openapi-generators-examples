import { initTRPC, TRPCError } from '@trpc/server'
import { PutPermissionPolicyRequestSchema, PutPermissionPolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729PutPermissionPolicyRouter = t.router({
  postXAmzTargetAWSWAF20190729PutPermissionPolicy: t.procedure
    .input(PutPermissionPolicyRequestSchema)
    .output(PutPermissionPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
