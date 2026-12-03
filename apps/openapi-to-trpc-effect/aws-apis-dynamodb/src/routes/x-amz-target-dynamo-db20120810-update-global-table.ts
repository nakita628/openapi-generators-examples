import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateGlobalTableInputSchema, UpdateGlobalTableOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810UpdateGlobalTableRouter = t.router({
  postXAmzTargetDynamoDB20120810UpdateGlobalTable: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateGlobalTableInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateGlobalTableOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
