import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionAssociateIpamResourceDiscoveryRouter = t.router({
  getActionAssociateIpamResourceDiscovery: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        IpamId: v.string(),
        IpamResourceDiscoveryId: v.string(),
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        ClientToken: v.optional(v.string()),
        Action: v.literal('AssociateIpamResourceDiscovery'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssociateIpamResourceDiscovery: t.procedure
    .input(
      v.object({
        Action: v.literal('AssociateIpamResourceDiscovery'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
