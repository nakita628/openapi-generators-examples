import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetQueryExecutionInputSchema, GetQueryExecutionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaGetQueryExecutionRouter = t.router({
  postXAmzTargetAmazonAthenaGetQueryExecution: t.procedure
    .input(Schema.toStandardSchemaV1(GetQueryExecutionInputSchema))
    .output(Schema.toStandardSchemaV1(GetQueryExecutionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
