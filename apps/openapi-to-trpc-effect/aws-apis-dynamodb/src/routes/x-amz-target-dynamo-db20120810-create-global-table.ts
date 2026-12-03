import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateGlobalTableInputSchema, CreateGlobalTableOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810CreateGlobalTableRouter = t.router({
  postXAmzTargetDynamoDB20120810CreateGlobalTable: t.procedure
    .input(Schema.toStandardSchemaV1(CreateGlobalTableInputSchema))
    .output(Schema.toStandardSchemaV1(CreateGlobalTableOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
