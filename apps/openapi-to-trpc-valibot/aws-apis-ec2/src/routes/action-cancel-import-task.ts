import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionCancelImportTaskRouter = t.router({
  getActionCancelImportTask: t.procedure
    .input(
      v.object({
        CancelReason: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        ImportTaskId: v.optional(v.string()),
        Action: v.literal('CancelImportTask'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCancelImportTask: t.procedure
    .input(v.object({ Action: v.literal('CancelImportTask'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
