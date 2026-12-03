import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EventLogCollectionSchema, EventLogSchema } from '../components'

const t = initTRPC.create()

export const eventLogsRouter = t.router({
  getEventLogs: t.procedure
    .input(
      z.object({
        limit: z.int().default(100).exactOptional(),
        offset: z.int().min(0).exactOptional(),
        order_by: z.string().exactOptional(),
      }),
    )
    .output(EventLogCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventLogsEventLogId: t.procedure
    .input(z.object({ event_log_id: z.int() }))
    .output(EventLogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
