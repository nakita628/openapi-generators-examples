import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionEnableAddressTransferRouter = t.router({
  getActionEnableAddressTransfer: t.procedure
    .input(
      z.object({
        AllocationId: z.string(),
        TransferAccountId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('EnableAddressTransfer'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionEnableAddressTransfer: t.procedure
    .input(
      z.object({ Action: z.literal('EnableAddressTransfer'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
