import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { HistoryExportResultEntitySchema } from '../components'

const t = initTRPC.create()

export const historyExportResultsRouter = t.router({
  getHistoryExportResults: t.procedure
    .input(
      v.object({
        user_id: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        history_export_id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(v.array(HistoryExportResultEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
