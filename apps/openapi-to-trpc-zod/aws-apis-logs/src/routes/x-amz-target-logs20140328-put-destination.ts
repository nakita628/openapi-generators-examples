import { initTRPC, TRPCError } from '@trpc/server'
import { PutDestinationRequestSchema, PutDestinationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328PutDestinationRouter = t.router({
  postXAmzTargetLogs20140328PutDestination: t.procedure
    .input(PutDestinationRequestSchema)
    .output(PutDestinationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
