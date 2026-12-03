import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetDatabaseRequestSchema, GetDatabaseResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetDatabaseRouter = t.router({
  postXAmzTargetAWSGlueGetDatabase: t.procedure
    .input(Schema.toStandardSchemaV1(GetDatabaseRequestSchema))
    .output(Schema.toStandardSchemaV1(GetDatabaseResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
