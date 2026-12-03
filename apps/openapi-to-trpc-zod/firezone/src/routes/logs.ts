import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LogResponseSchema, LogsResponseSchema } from '../components'

const t = initTRPC.create()

export const logsRouter = t.router({
  getLogsLogId: t.procedure
    .input(z.object({ log_id: z.string() }))
    .output(LogResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLogs: t.procedure
    .input(
      z.object({
        type: z.string(),
        limit: z.int().min(1).max(100).exactOptional(),
        page_cursor: z.string().exactOptional(),
        begin: z.string().exactOptional(),
        end: z.string().exactOptional(),
        actor_id: z.string().exactOptional(),
        actor_email: z.string().exactOptional(),
      }),
    )
    .output(LogsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
