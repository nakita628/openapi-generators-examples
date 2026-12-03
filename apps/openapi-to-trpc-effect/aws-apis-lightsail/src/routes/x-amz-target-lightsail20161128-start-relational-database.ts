import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartRelationalDatabaseRequestSchema,
  StartRelationalDatabaseResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128StartRelationalDatabaseRouter = t.router({
  postXAmzTargetLightsail20161128StartRelationalDatabase: t.procedure
    .input(Schema.toStandardSchemaV1(StartRelationalDatabaseRequestSchema))
    .output(Schema.toStandardSchemaV1(StartRelationalDatabaseResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
