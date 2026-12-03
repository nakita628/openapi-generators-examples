import { initTRPC, TRPCError } from '@trpc/server'
import { CreateLogGroupRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328CreateLogGroupRouter = t.router({
  postXAmzTargetLogs20140328CreateLogGroup: t.procedure
    .input(CreateLogGroupRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
