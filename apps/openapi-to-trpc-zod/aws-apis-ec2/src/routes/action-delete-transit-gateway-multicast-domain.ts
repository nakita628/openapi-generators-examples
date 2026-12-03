import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteTransitGatewayMulticastDomainRouter = t.router({
  getActionDeleteTransitGatewayMulticastDomain: t.procedure
    .input(
      z.object({
        TransitGatewayMulticastDomainId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DeleteTransitGatewayMulticastDomain'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTransitGatewayMulticastDomain: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteTransitGatewayMulticastDomain'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
