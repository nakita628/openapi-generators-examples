import { initTRPC, TRPCError } from '@trpc/server'
import {
  BatchGetPreparedStatementInputSchema,
  BatchGetPreparedStatementOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaBatchGetPreparedStatementRouter = t.router({
  postXAmzTargetAmazonAthenaBatchGetPreparedStatement: t.procedure
    .input(BatchGetPreparedStatementInputSchema)
    .output(BatchGetPreparedStatementOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
