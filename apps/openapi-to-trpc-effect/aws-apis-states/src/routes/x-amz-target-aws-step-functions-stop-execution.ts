import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopExecutionInputSchema, StopExecutionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsStopExecutionRouter = t.router({
  postXAmzTargetAWSStepFunctionsStopExecution: t.procedure
    .input(Schema.toStandardSchemaV1(StopExecutionInputSchema))
    .output(Schema.toStandardSchemaV1(StopExecutionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
