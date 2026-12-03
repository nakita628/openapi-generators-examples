import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteItemInputSchema, DeleteItemOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810DeleteItemRouter = t.router({
  postXAmzTargetDynamoDB20120810DeleteItem: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteItemInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteItemOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
