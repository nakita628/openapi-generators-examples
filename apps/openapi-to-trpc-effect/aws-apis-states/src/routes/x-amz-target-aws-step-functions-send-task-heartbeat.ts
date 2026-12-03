import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SendTaskHeartbeatInputSchema, SendTaskHeartbeatOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsSendTaskHeartbeatRouter = t.router({
  postXAmzTargetAWSStepFunctionsSendTaskHeartbeat: t.procedure
    .input(Schema.toStandardSchemaV1(SendTaskHeartbeatInputSchema))
    .output(Schema.toStandardSchemaV1(SendTaskHeartbeatOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
