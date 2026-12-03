import { initTRPC, TRPCError } from '@trpc/server'
import { PutResourcePolicyRequestSchema, PutResourcePolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGluePutResourcePolicyRouter = t.router({
  postXAmzTargetAWSGluePutResourcePolicy: t.procedure
    .input(PutResourcePolicyRequestSchema)
    .output(PutResourcePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
