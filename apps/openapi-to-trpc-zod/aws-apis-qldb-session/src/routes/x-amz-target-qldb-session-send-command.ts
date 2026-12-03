import { initTRPC, TRPCError } from '@trpc/server'
import { SendCommandRequestSchema, SendCommandResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetQLDBSessionSendCommandRouter = t.router({
  postXAmzTargetQLDBSessionSendCommand: t.procedure
    .input(SendCommandRequestSchema)
    .output(SendCommandResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
