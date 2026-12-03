import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BatchWriteItemInputSchema, BatchWriteItemOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810BatchWriteItemRouter = t.router({
  postXAmzTargetDynamoDB20120810BatchWriteItem: t.procedure
    .input(Schema.toStandardSchemaV1(BatchWriteItemInputSchema))
    .output(Schema.toStandardSchemaV1(BatchWriteItemOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
