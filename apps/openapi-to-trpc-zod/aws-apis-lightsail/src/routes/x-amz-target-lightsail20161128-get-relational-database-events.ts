import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetRelationalDatabaseEventsRequestSchema,
  GetRelationalDatabaseEventsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetRelationalDatabaseEventsRouter = t.router({
  postXAmzTargetLightsail20161128GetRelationalDatabaseEvents: t.procedure
    .input(GetRelationalDatabaseEventsRequestSchema)
    .output(GetRelationalDatabaseEventsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
