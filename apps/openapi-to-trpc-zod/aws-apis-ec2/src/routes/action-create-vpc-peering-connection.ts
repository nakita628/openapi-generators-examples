import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateVpcPeeringConnectionRouter = t.router({
  getActionCreateVpcPeeringConnection: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        PeerOwnerId: z.string().exactOptional(),
        PeerVpcId: z.string().exactOptional(),
        VpcId: z.string(),
        PeerRegion: z.string().exactOptional(),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        Action: z.literal('CreateVpcPeeringConnection'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateVpcPeeringConnection: t.procedure
    .input(
      z.object({
        Action: z.literal('CreateVpcPeeringConnection'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
