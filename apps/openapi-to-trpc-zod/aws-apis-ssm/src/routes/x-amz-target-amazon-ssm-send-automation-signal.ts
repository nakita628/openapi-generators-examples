import { initTRPC, TRPCError } from '@trpc/server'
import { SendAutomationSignalRequestSchema, SendAutomationSignalResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMSendAutomationSignalRouter = t.router({
  postXAmzTargetAmazonSSMSendAutomationSignal: t.procedure
    .input(SendAutomationSignalRequestSchema)
    .output(SendAutomationSignalResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
