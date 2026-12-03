import { initTRPC, TRPCError } from '@trpc/server'
import { StartAccessLoggingInputSchema, StartAccessLoggingOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMediaStore20170901StartAccessLoggingRouter = t.router({
  postXAmzTargetMediaStore20170901StartAccessLogging: t.procedure
    .input(StartAccessLoggingInputSchema)
    .output(StartAccessLoggingOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
