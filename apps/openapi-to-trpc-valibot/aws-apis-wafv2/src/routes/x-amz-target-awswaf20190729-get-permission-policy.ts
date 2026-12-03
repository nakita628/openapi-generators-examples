import { initTRPC, TRPCError } from '@trpc/server'
import { GetPermissionPolicyRequestSchema, GetPermissionPolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729GetPermissionPolicyRouter = t.router({
  postXAmzTargetAWSWAF20190729GetPermissionPolicy: t.procedure
    .input(GetPermissionPolicyRequestSchema)
    .output(GetPermissionPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
