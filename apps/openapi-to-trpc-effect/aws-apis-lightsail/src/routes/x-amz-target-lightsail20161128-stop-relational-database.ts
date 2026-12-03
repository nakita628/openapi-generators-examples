import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StopRelationalDatabaseRequestSchema,
  StopRelationalDatabaseResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128StopRelationalDatabaseRouter = t.router({
  postXAmzTargetLightsail20161128StopRelationalDatabase: t.procedure
    .input(Schema.toStandardSchemaV1(StopRelationalDatabaseRequestSchema))
    .output(Schema.toStandardSchemaV1(StopRelationalDatabaseResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
