import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateVpnGatewayRouter = t.router({
  getActionCreateVpnGateway: t.procedure
    .input(
      z.object({
        AvailabilityZone: z.string().exactOptional(),
        Type: z.literal('ipsec.1'),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        AmazonSideAsn: z.int().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('CreateVpnGateway'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateVpnGateway: t.procedure
    .input(z.object({ Action: z.literal('CreateVpnGateway'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
