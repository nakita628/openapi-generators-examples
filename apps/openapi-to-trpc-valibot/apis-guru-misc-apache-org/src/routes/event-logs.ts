import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EventLogCollectionSchema, EventLogSchema } from '../components'

const t = initTRPC.create()

export const eventLogsRouter = t.router({
  getEventLogs: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer()), 100),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        order_by: v.optional(v.string()),
      }),
    )
    .output(EventLogCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventLogsEventLogId: t.procedure
    .input(v.object({ event_log_id: v.pipe(v.number(), v.integer()) }))
    .output(EventLogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
