import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionConfirmProductInstanceRouter = t.router({
  getActionConfirmProductInstance: t.procedure
    .input(
      z.object({
        InstanceId: z.string(),
        ProductCode: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('ConfirmProductInstance'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionConfirmProductInstance: t.procedure
    .input(
      z.object({ Action: z.literal('ConfirmProductInstance'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
