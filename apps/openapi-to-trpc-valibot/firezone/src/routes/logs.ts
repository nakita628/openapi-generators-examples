import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LogResponseSchema, LogsResponseSchema } from '../components'

const t = initTRPC.create()

export const logsRouter = t.router({
  getLogsLogId: t.procedure
    .input(v.object({ log_id: v.string() }))
    .output(LogResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLogs: t.procedure
    .input(
      v.object({
        type: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        page_cursor: v.optional(v.string()),
        begin: v.optional(v.string()),
        end: v.optional(v.string()),
        actor_id: v.optional(v.string()),
        actor_email: v.optional(v.string()),
      }),
    )
    .output(LogsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
