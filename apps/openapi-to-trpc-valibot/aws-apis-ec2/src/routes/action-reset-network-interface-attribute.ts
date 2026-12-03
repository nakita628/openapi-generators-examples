import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionResetNetworkInterfaceAttributeRouter = t.router({
  getActionResetNetworkInterfaceAttribute: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        NetworkInterfaceId: v.string(),
        SourceDestCheck: v.optional(v.string()),
        Action: v.literal('ResetNetworkInterfaceAttribute'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionResetNetworkInterfaceAttribute: t.procedure
    .input(
      v.object({
        Action: v.literal('ResetNetworkInterfaceAttribute'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
