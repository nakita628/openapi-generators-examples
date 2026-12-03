import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteSchemaVersionsInputSchema, DeleteSchemaVersionsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueDeleteSchemaVersionsRouter = t.router({
  postXAmzTargetAWSGlueDeleteSchemaVersions: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteSchemaVersionsInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteSchemaVersionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
