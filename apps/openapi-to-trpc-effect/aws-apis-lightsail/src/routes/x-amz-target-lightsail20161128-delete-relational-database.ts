import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteRelationalDatabaseRequestSchema,
  DeleteRelationalDatabaseResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DeleteRelationalDatabaseRouter = t.router({
  postXAmzTargetLightsail20161128DeleteRelationalDatabase: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteRelationalDatabaseRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteRelationalDatabaseResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
