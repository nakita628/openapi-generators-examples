import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetRelationalDatabaseLogEventsRequestSchema,
  GetRelationalDatabaseLogEventsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetRelationalDatabaseLogEventsRouter = t.router({
  postXAmzTargetLightsail20161128GetRelationalDatabaseLogEvents: t.procedure
    .input(Schema.toStandardSchemaV1(GetRelationalDatabaseLogEventsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetRelationalDatabaseLogEventsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
