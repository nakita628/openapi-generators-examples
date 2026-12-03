import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchGetPreparedStatementInputSchema,
  BatchGetPreparedStatementOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaBatchGetPreparedStatementRouter = t.router({
  postXAmzTargetAmazonAthenaBatchGetPreparedStatement: t.procedure
    .input(Schema.toStandardSchemaV1(BatchGetPreparedStatementInputSchema))
    .output(Schema.toStandardSchemaV1(BatchGetPreparedStatementOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
