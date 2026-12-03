import { initTRPC, TRPCError } from '@trpc/server'
import { GetQueryExecutionInputSchema, GetQueryExecutionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaGetQueryExecutionRouter = t.router({
  postXAmzTargetAmazonAthenaGetQueryExecution: t.procedure
    .input(GetQueryExecutionInputSchema)
    .output(GetQueryExecutionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
