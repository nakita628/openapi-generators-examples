import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SendTaskFailureInputSchema, SendTaskFailureOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsSendTaskFailureRouter = t.router({
  postXAmzTargetAWSStepFunctionsSendTaskFailure: t.procedure
    .input(Schema.toStandardSchemaV1(SendTaskFailureInputSchema))
    .output(Schema.toStandardSchemaV1(SendTaskFailureOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
