import { initTRPC, TRPCError } from '@trpc/server'
import {
  BatchGetQueryExecutionInputSchema,
  BatchGetQueryExecutionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaBatchGetQueryExecutionRouter = t.router({
  postXAmzTargetAmazonAthenaBatchGetQueryExecution: t.procedure
    .input(BatchGetQueryExecutionInputSchema)
    .output(BatchGetQueryExecutionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
