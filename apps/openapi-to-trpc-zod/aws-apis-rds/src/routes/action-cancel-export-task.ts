import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionCancelExportTaskRouter = t.router({
  getActionCancelExportTask: t.procedure
    .input(
      z.object({
        ExportTaskIdentifier: z.string(),
        Action: z.literal('CancelExportTask'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCancelExportTask: t.procedure
    .input(z.object({ Action: z.literal('CancelExportTask'), Version: z.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
