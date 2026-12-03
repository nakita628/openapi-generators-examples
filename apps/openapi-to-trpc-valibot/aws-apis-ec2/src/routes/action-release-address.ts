import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionReleaseAddressRouter = t.router({
  getActionReleaseAddress: t.procedure
    .input(
      v.object({
        AllocationId: v.optional(v.string()),
        PublicIp: v.optional(v.string()),
        NetworkBorderGroup: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('ReleaseAddress'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionReleaseAddress: t.procedure
    .input(v.object({ Action: v.literal('ReleaseAddress'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
