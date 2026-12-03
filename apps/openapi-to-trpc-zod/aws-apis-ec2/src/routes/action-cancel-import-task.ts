import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionCancelImportTaskRouter = t.router({
  getActionCancelImportTask: t.procedure
    .input(
      z.object({
        CancelReason: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        ImportTaskId: z.string().exactOptional(),
        Action: z.literal('CancelImportTask'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCancelImportTask: t.procedure
    .input(z.object({ Action: z.literal('CancelImportTask'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
