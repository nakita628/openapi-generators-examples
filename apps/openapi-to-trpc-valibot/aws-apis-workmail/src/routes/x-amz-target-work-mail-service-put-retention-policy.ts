import { initTRPC, TRPCError } from '@trpc/server'
import { PutRetentionPolicyRequestSchema, PutRetentionPolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServicePutRetentionPolicyRouter = t.router({
  postXAmzTargetWorkMailServicePutRetentionPolicy: t.procedure
    .input(PutRetentionPolicyRequestSchema)
    .output(PutRetentionPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
