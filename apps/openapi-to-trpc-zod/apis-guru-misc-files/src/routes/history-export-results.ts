import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { HistoryExportResultEntitySchema } from '../components'

const t = initTRPC.create()

export const historyExportResultsRouter = t.router({
  getHistoryExportResults: t.procedure
    .input(
      z.object({
        user_id: z.int32().exactOptional(),
        cursor: z.string().exactOptional(),
        per_page: z.int32().exactOptional(),
        history_export_id: z.int32(),
      }),
    )
    .output(z.array(HistoryExportResultEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
