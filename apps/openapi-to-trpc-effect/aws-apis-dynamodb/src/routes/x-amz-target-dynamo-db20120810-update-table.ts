import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateTableInputSchema, UpdateTableOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810UpdateTableRouter = t.router({
  postXAmzTargetDynamoDB20120810UpdateTable: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateTableInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateTableOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
