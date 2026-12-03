import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateTransitGatewayRouteTableRouter = t.router({
  getActionCreateTransitGatewayRouteTable: t.procedure
    .input(
      z.object({
        TransitGatewayId: z.string(),
        TagSpecifications: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('CreateTransitGatewayRouteTable'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateTransitGatewayRouteTable: t.procedure
    .input(
      z.object({
        Action: z.literal('CreateTransitGatewayRouteTable'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
