import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SendTaskSuccessInputSchema, SendTaskSuccessOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsSendTaskSuccessRouter = t.router({
  postXAmzTargetAWSStepFunctionsSendTaskSuccess: t.procedure
    .input(Schema.toStandardSchemaV1(SendTaskSuccessInputSchema))
    .output(Schema.toStandardSchemaV1(SendTaskSuccessOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
