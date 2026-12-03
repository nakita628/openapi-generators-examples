import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateSubnetRouter = t.router({
  getActionCreateSubnet: t.procedure
    .input(
      z.object({
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        AvailabilityZone: z.string().exactOptional(),
        AvailabilityZoneId: z.string().exactOptional(),
        CidrBlock: z.string().exactOptional(),
        Ipv6CidrBlock: z.string().exactOptional(),
        OutpostArn: z.string().exactOptional(),
        VpcId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Ipv6Native: z.boolean().exactOptional(),
        Action: z.literal('CreateSubnet'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateSubnet: t.procedure
    .input(z.object({ Action: z.literal('CreateSubnet'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
