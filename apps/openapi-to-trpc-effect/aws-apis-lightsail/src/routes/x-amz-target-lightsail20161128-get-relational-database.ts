import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetRelationalDatabaseRequestSchema,
  GetRelationalDatabaseResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetRelationalDatabaseRouter = t.router({
  postXAmzTargetLightsail20161128GetRelationalDatabase: t.procedure
    .input(Schema.toStandardSchemaV1(GetRelationalDatabaseRequestSchema))
    .output(Schema.toStandardSchemaV1(GetRelationalDatabaseResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
