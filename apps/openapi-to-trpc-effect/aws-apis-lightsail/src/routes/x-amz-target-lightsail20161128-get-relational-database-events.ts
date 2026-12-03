import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetRelationalDatabaseEventsRequestSchema,
  GetRelationalDatabaseEventsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetRelationalDatabaseEventsRouter = t.router({
  postXAmzTargetLightsail20161128GetRelationalDatabaseEvents: t.procedure
    .input(Schema.toStandardSchemaV1(GetRelationalDatabaseEventsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetRelationalDatabaseEventsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
