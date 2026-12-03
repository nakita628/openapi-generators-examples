import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteLogGroupRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328DeleteLogGroupRouter = t.router({
  postXAmzTargetLogs20140328DeleteLogGroup: t.procedure
    .input(DeleteLogGroupRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
