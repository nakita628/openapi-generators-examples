import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SendAutomationSignalRequestSchema, SendAutomationSignalResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMSendAutomationSignalRouter = t.router({
  postXAmzTargetAmazonSSMSendAutomationSignal: t.procedure
    .input(Schema.toStandardSchemaV1(SendAutomationSignalRequestSchema))
    .output(Schema.toStandardSchemaV1(SendAutomationSignalResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
