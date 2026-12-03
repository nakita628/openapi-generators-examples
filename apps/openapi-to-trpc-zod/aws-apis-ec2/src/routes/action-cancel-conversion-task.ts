import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionCancelConversionTaskRouter = t.router({
  getActionCancelConversionTask: t.procedure
    .input(
      z.object({
        ConversionTaskId: z.string(),
        DryRun: z.boolean().exactOptional(),
        ReasonMessage: z.string().exactOptional(),
        Action: z.literal('CancelConversionTask'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCancelConversionTask: t.procedure
    .input(
      z.object({ Action: z.literal('CancelConversionTask'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
