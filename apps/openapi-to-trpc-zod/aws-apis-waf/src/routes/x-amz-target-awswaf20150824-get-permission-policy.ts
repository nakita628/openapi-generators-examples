import { initTRPC, TRPCError } from '@trpc/server'
import { GetPermissionPolicyRequestSchema, GetPermissionPolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824GetPermissionPolicyRouter = t.router({
  postXAmzTargetAWSWAF20150824GetPermissionPolicy: t.procedure
    .input(GetPermissionPolicyRequestSchema)
    .output(GetPermissionPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
