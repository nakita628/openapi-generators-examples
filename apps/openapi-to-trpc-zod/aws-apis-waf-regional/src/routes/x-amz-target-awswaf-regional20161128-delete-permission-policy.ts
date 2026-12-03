import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeletePermissionPolicyRequestSchema,
  DeletePermissionPolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128DeletePermissionPolicyRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128DeletePermissionPolicy: t.procedure
    .input(DeletePermissionPolicyRequestSchema)
    .output(DeletePermissionPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
