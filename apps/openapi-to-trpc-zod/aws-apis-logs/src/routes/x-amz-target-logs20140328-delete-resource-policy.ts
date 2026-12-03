import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteResourcePolicyRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328DeleteResourcePolicyRouter = t.router({
  postXAmzTargetLogs20140328DeleteResourcePolicy: t.procedure
    .input(DeleteResourcePolicyRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
