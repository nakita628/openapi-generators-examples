import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TransactGetItemsInputSchema, TransactGetItemsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810TransactGetItemsRouter = t.router({
  postXAmzTargetDynamoDB20120810TransactGetItems: t.procedure
    .input(Schema.toStandardSchemaV1(TransactGetItemsInputSchema))
    .output(Schema.toStandardSchemaV1(TransactGetItemsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
