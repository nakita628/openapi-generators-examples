import { initTRPC, TRPCError } from '@trpc/server'
import { DeletePolicyRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101DeletePolicyRouter = t.router({
  postXAmzTargetAWSFMS20180101DeletePolicy: t.procedure
    .input(DeletePolicyRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
