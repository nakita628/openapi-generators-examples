import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionAssociateRouteTableRouter = t.router({
  getActionAssociateRouteTable: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        RouteTableId: z.string(),
        SubnetId: z.string().exactOptional(),
        GatewayId: z.string().exactOptional(),
        Action: z.literal('AssociateRouteTable'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssociateRouteTable: t.procedure
    .input(z.object({ Action: z.literal('AssociateRouteTable'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
