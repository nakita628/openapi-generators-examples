import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartExecutionInputSchema, StartExecutionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsStartExecutionRouter = t.router({
  postXAmzTargetAWSStepFunctionsStartExecution: t.procedure
    .input(Schema.toStandardSchemaV1(StartExecutionInputSchema))
    .output(Schema.toStandardSchemaV1(StartExecutionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
