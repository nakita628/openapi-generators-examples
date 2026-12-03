import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetRelationalDatabaseLogEventsRequestSchema,
  GetRelationalDatabaseLogEventsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetRelationalDatabaseLogEventsRouter = t.router({
  postXAmzTargetLightsail20161128GetRelationalDatabaseLogEvents: t.procedure
    .input(GetRelationalDatabaseLogEventsRequestSchema)
    .output(GetRelationalDatabaseLogEventsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
