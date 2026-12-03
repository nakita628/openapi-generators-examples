import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteRetentionPolicyRequestSchema,
  DeleteRetentionPolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceDeleteRetentionPolicyRouter = t.router({
  postXAmzTargetWorkMailServiceDeleteRetentionPolicy: t.procedure
    .input(DeleteRetentionPolicyRequestSchema)
    .output(DeleteRetentionPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
