import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeletePermissionPolicyRequestSchema,
  DeletePermissionPolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729DeletePermissionPolicyRouter = t.router({
  postXAmzTargetAWSWAF20190729DeletePermissionPolicy: t.procedure
    .input(DeletePermissionPolicyRequestSchema)
    .output(DeletePermissionPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
