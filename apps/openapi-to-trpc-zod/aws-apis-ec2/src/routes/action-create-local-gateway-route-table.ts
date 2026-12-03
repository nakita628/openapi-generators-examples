import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateLocalGatewayRouteTableRouter = t.router({
  getActionCreateLocalGatewayRouteTable: t.procedure
    .input(
      z.object({
        LocalGatewayId: z.string(),
        Mode: z.enum(['direct-vpc-routing', 'coip']).exactOptional(),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('CreateLocalGatewayRouteTable'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateLocalGatewayRouteTable: t.procedure
    .input(
      z.object({
        Action: z.literal('CreateLocalGatewayRouteTable'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
