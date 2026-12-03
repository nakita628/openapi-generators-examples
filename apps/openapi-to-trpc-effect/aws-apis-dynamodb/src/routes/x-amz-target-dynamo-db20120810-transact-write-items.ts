import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TransactWriteItemsInputSchema, TransactWriteItemsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810TransactWriteItemsRouter = t.router({
  postXAmzTargetDynamoDB20120810TransactWriteItems: t.procedure
    .input(Schema.toStandardSchemaV1(TransactWriteItemsInputSchema))
    .output(Schema.toStandardSchemaV1(TransactWriteItemsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
