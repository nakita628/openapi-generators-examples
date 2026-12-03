import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchGetQueryExecutionInputSchema,
  BatchGetQueryExecutionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaBatchGetQueryExecutionRouter = t.router({
  postXAmzTargetAmazonAthenaBatchGetQueryExecution: t.procedure
    .input(Schema.toStandardSchemaV1(BatchGetQueryExecutionInputSchema))
    .output(Schema.toStandardSchemaV1(BatchGetQueryExecutionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
