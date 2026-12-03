import { initTRPC, TRPCError } from '@trpc/server'
import { StopQueryRequestSchema, StopQueryResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328StopQueryRouter = t.router({
  postXAmzTargetLogs20140328StopQuery: t.procedure
    .input(StopQueryRequestSchema)
    .output(StopQueryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
