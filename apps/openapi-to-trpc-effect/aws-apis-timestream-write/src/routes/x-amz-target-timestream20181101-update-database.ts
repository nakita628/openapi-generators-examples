import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateDatabaseRequestSchema, UpdateDatabaseResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101UpdateDatabaseRouter = t.router({
  postXAmzTargetTimestream20181101UpdateDatabase: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateDatabaseRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateDatabaseResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
