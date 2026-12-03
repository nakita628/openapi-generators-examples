import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  RebootRelationalDatabaseRequestSchema,
  RebootRelationalDatabaseResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128RebootRelationalDatabaseRouter = t.router({
  postXAmzTargetLightsail20161128RebootRelationalDatabase: t.procedure
    .input(Schema.toStandardSchemaV1(RebootRelationalDatabaseRequestSchema))
    .output(Schema.toStandardSchemaV1(RebootRelationalDatabaseResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
