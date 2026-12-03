import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionEnableAddressTransferRouter = t.router({
  getActionEnableAddressTransfer: t.procedure
    .input(
      v.object({
        AllocationId: v.string(),
        TransferAccountId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('EnableAddressTransfer'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionEnableAddressTransfer: t.procedure
    .input(
      v.object({ Action: v.literal('EnableAddressTransfer'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
