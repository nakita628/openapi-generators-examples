import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionAssociateIpamResourceDiscoveryRouter = t.router({
  getActionAssociateIpamResourceDiscovery: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        IpamId: z.string(),
        IpamResourceDiscoveryId: z.string(),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        ClientToken: z.string().exactOptional(),
        Action: z.literal('AssociateIpamResourceDiscovery'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssociateIpamResourceDiscovery: t.procedure
    .input(
      z.object({
        Action: z.literal('AssociateIpamResourceDiscovery'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
