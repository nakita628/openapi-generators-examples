import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateSubnetRouter = t.router({
  getActionCreateSubnet: t.procedure
    .input(
      v.object({
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        AvailabilityZone: v.optional(v.string()),
        AvailabilityZoneId: v.optional(v.string()),
        CidrBlock: v.optional(v.string()),
        Ipv6CidrBlock: v.optional(v.string()),
        OutpostArn: v.optional(v.string()),
        VpcId: v.string(),
        DryRun: v.optional(v.boolean()),
        Ipv6Native: v.optional(v.boolean()),
        Action: v.literal('CreateSubnet'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateSubnet: t.procedure
    .input(v.object({ Action: v.literal('CreateSubnet'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
