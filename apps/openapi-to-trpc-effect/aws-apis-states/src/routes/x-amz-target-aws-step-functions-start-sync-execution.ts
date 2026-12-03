import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartSyncExecutionInputSchema, StartSyncExecutionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsStartSyncExecutionRouter = t.router({
  postXAmzTargetAWSStepFunctionsStartSyncExecution: t.procedure
    .input(Schema.toStandardSchemaV1(StartSyncExecutionInputSchema))
    .output(Schema.toStandardSchemaV1(StartSyncExecutionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
