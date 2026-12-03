import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetItemInputSchema, GetItemOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810GetItemRouter = t.router({
  postXAmzTargetDynamoDB20120810GetItem: t.procedure
    .input(Schema.toStandardSchemaV1(GetItemInputSchema))
    .output(Schema.toStandardSchemaV1(GetItemOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
