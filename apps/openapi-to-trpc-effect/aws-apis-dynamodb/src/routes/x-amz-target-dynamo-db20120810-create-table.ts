import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateTableInputSchema, CreateTableOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810CreateTableRouter = t.router({
  postXAmzTargetDynamoDB20120810CreateTable: t.procedure
    .input(Schema.toStandardSchemaV1(CreateTableInputSchema))
    .output(Schema.toStandardSchemaV1(CreateTableOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
