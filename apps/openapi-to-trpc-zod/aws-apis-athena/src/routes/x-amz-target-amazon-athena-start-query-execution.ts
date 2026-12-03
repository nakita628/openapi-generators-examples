import { initTRPC, TRPCError } from '@trpc/server'
import { StartQueryExecutionInputSchema, StartQueryExecutionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaStartQueryExecutionRouter = t.router({
  postXAmzTargetAmazonAthenaStartQueryExecution: t.procedure
    .input(StartQueryExecutionInputSchema)
    .output(StartQueryExecutionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
