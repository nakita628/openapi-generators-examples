import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDisableAddressTransferRouter = t.router({
  getActionDisableAddressTransfer: t.procedure
    .input(
      v.object({
        AllocationId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DisableAddressTransfer'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisableAddressTransfer: t.procedure
    .input(
      v.object({ Action: v.literal('DisableAddressTransfer'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
