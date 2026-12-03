import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteTableInputSchema, DeleteTableOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810DeleteTableRouter = t.router({
  postXAmzTargetDynamoDB20120810DeleteTable: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteTableInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteTableOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
