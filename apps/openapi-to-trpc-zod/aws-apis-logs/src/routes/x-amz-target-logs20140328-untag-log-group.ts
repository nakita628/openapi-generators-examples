import { initTRPC, TRPCError } from '@trpc/server'
import { UntagLogGroupRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328UntagLogGroupRouter = t.router({
  postXAmzTargetLogs20140328UntagLogGroup: t.procedure
    .input(UntagLogGroupRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
