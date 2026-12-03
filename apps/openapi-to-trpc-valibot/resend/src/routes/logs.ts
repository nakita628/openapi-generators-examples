import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListLogsResponseSchema, LogSchema } from '../components'

const t = initTRPC.create()

export const logsRouter = t.router({
  getLogs: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          after: v.string(),
          before: v.string(),
        }),
      ),
    )
    .output(ListLogsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLogsLogId: t.procedure
    .input(
      v.object({
        log_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(LogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
