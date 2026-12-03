import { initTRPC, TRPCError } from '@trpc/server'
import { StartSyncExecutionInputSchema, StartSyncExecutionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsStartSyncExecutionRouter = t.router({
  postXAmzTargetAWSStepFunctionsStartSyncExecution: t.procedure
    .input(StartSyncExecutionInputSchema)
    .output(StartSyncExecutionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
