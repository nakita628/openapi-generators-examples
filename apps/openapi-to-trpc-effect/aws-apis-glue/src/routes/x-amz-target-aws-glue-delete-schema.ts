import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteSchemaInputSchema, DeleteSchemaResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueDeleteSchemaRouter = t.router({
  postXAmzTargetAWSGlueDeleteSchema: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteSchemaInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteSchemaResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
