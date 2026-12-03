import { initTRPC, TRPCError } from '@trpc/server'
import { StopAccessLoggingInputSchema, StopAccessLoggingOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMediaStore20170901StopAccessLoggingRouter = t.router({
  postXAmzTargetMediaStore20170901StopAccessLogging: t.procedure
    .input(StopAccessLoggingInputSchema)
    .output(StopAccessLoggingOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
