import { initTRPC, TRPCError } from '@trpc/server'
import { PutPermissionPolicyRequestSchema, PutPermissionPolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824PutPermissionPolicyRouter = t.router({
  postXAmzTargetAWSWAF20150824PutPermissionPolicy: t.procedure
    .input(PutPermissionPolicyRequestSchema)
    .output(PutPermissionPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
