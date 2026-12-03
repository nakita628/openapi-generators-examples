import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDisassociateIpamResourceDiscoveryRouter = t.router({
  getActionDisassociateIpamResourceDiscovery: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        IpamResourceDiscoveryAssociationId: v.string(),
        Action: v.literal('DisassociateIpamResourceDiscovery'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisassociateIpamResourceDiscovery: t.procedure
    .input(
      v.object({
        Action: v.literal('DisassociateIpamResourceDiscovery'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
