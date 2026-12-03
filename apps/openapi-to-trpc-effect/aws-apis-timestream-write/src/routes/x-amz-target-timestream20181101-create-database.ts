import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateDatabaseRequestSchema, CreateDatabaseResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101CreateDatabaseRouter = t.router({
  postXAmzTargetTimestream20181101CreateDatabase: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDatabaseRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateDatabaseResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
