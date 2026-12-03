import { initTRPC, TRPCError } from '@trpc/server'
import { StopQueryExecutionInputSchema, StopQueryExecutionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaStopQueryExecutionRouter = t.router({
  postXAmzTargetAmazonAthenaStopQueryExecution: t.procedure
    .input(StopQueryExecutionInputSchema)
    .output(StopQueryExecutionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
