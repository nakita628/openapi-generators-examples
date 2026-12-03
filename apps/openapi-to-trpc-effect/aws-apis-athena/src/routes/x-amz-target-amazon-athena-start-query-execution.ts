import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartQueryExecutionInputSchema, StartQueryExecutionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaStartQueryExecutionRouter = t.router({
  postXAmzTargetAmazonAthenaStartQueryExecution: t.procedure
    .input(Schema.toStandardSchemaV1(StartQueryExecutionInputSchema))
    .output(Schema.toStandardSchemaV1(StartQueryExecutionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
