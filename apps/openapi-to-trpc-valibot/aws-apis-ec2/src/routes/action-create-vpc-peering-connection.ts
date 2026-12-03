import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateVpcPeeringConnectionRouter = t.router({
  getActionCreateVpcPeeringConnection: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        PeerOwnerId: v.optional(v.string()),
        PeerVpcId: v.optional(v.string()),
        VpcId: v.string(),
        PeerRegion: v.optional(v.string()),
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        Action: v.literal('CreateVpcPeeringConnection'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateVpcPeeringConnection: t.procedure
    .input(
      v.object({
        Action: v.literal('CreateVpcPeeringConnection'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
