import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateRelationalDatabaseRequestSchema,
  CreateRelationalDatabaseResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CreateRelationalDatabaseRouter = t.router({
  postXAmzTargetLightsail20161128CreateRelationalDatabase: t.procedure
    .input(Schema.toStandardSchemaV1(CreateRelationalDatabaseRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateRelationalDatabaseResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
