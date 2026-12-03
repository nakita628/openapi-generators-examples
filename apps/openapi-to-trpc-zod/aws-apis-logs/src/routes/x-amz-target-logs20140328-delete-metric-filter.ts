import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteMetricFilterRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328DeleteMetricFilterRouter = t.router({
  postXAmzTargetLogs20140328DeleteMetricFilter: t.procedure
    .input(DeleteMetricFilterRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
