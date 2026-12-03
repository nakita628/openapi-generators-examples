import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeletePermissionPolicyRequestSchema,
  DeletePermissionPolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824DeletePermissionPolicyRouter = t.router({
  postXAmzTargetAWSWAF20150824DeletePermissionPolicy: t.procedure
    .input(DeletePermissionPolicyRequestSchema)
    .output(DeletePermissionPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
