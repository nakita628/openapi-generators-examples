import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionCancelExportTaskRouter = t.router({
  getActionCancelExportTask: t.procedure
    .input(
      v.object({
        ExportTaskId: v.string(),
        Action: v.literal('CancelExportTask'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCancelExportTask: t.procedure
    .input(v.object({ Action: v.literal('CancelExportTask'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
