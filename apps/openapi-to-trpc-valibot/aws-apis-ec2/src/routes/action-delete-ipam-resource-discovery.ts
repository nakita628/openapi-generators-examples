import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteIpamResourceDiscoveryRouter = t.router({
  getActionDeleteIpamResourceDiscovery: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        IpamResourceDiscoveryId: v.string(),
        Action: v.literal('DeleteIpamResourceDiscovery'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteIpamResourceDiscovery: t.procedure
    .input(
      v.object({
        Action: v.literal('DeleteIpamResourceDiscovery'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
