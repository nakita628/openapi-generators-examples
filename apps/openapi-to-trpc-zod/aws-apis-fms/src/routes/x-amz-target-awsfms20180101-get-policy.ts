import { initTRPC, TRPCError } from '@trpc/server'
import { GetPolicyRequestSchema, GetPolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101GetPolicyRouter = t.router({
  postXAmzTargetAWSFMS20180101GetPolicy: t.procedure
    .input(GetPolicyRequestSchema)
    .output(GetPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
