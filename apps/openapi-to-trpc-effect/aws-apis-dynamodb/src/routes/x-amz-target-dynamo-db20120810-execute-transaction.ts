import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ExecuteTransactionInputSchema, ExecuteTransactionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810ExecuteTransactionRouter = t.router({
  postXAmzTargetDynamoDB20120810ExecuteTransaction: t.procedure
    .input(Schema.toStandardSchemaV1(ExecuteTransactionInputSchema))
    .output(Schema.toStandardSchemaV1(ExecuteTransactionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
