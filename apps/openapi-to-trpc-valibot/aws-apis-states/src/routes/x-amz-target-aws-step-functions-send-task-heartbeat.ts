import { initTRPC, TRPCError } from '@trpc/server'
import { SendTaskHeartbeatInputSchema, SendTaskHeartbeatOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsSendTaskHeartbeatRouter = t.router({
  postXAmzTargetAWSStepFunctionsSendTaskHeartbeat: t.procedure
    .input(SendTaskHeartbeatInputSchema)
    .output(SendTaskHeartbeatOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
