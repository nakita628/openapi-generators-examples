import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopQueryExecutionInputSchema, StopQueryExecutionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaStopQueryExecutionRouter = t.router({
  postXAmzTargetAmazonAthenaStopQueryExecution: t.procedure
    .input(Schema.toStandardSchemaV1(StopQueryExecutionInputSchema))
    .output(Schema.toStandardSchemaV1(StopQueryExecutionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
