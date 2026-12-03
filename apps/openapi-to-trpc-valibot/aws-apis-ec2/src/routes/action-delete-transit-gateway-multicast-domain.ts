import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteTransitGatewayMulticastDomainRouter = t.router({
  getActionDeleteTransitGatewayMulticastDomain: t.procedure
    .input(
      v.object({
        TransitGatewayMulticastDomainId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DeleteTransitGatewayMulticastDomain'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTransitGatewayMulticastDomain: t.procedure
    .input(
      v.object({
        Action: v.literal('DeleteTransitGatewayMulticastDomain'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
