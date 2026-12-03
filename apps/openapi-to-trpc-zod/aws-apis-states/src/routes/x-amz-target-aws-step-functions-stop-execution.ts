import { initTRPC, TRPCError } from '@trpc/server'
import { StopExecutionInputSchema, StopExecutionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsStopExecutionRouter = t.router({
  postXAmzTargetAWSStepFunctionsStopExecution: t.procedure
    .input(StopExecutionInputSchema)
    .output(StopExecutionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
