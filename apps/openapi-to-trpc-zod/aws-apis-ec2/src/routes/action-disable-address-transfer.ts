import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDisableAddressTransferRouter = t.router({
  getActionDisableAddressTransfer: t.procedure
    .input(
      z.object({
        AllocationId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DisableAddressTransfer'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisableAddressTransfer: t.procedure
    .input(
      z.object({ Action: z.literal('DisableAddressTransfer'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
