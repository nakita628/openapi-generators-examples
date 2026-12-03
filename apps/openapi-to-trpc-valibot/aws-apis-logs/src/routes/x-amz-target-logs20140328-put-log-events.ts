import { initTRPC, TRPCError } from '@trpc/server'
import { PutLogEventsRequestSchema, PutLogEventsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328PutLogEventsRouter = t.router({
  postXAmzTargetLogs20140328PutLogEvents: t.procedure
    .input(PutLogEventsRequestSchema)
    .output(PutLogEventsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
