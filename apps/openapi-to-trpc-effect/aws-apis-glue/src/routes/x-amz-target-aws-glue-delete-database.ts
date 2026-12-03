import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteDatabaseRequestSchema, DeleteDatabaseResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueDeleteDatabaseRouter = t.router({
  postXAmzTargetAWSGlueDeleteDatabase: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteDatabaseRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteDatabaseResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
