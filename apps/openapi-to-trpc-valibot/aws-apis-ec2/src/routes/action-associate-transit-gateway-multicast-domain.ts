import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SubnetIdSchema } from '../components'

const t = initTRPC.create()

export const ActionAssociateTransitGatewayMulticastDomainRouter = t.router({
  getActionAssociateTransitGatewayMulticastDomain: t.procedure
    .input(
      v.object({
        TransitGatewayMulticastDomainId: v.string(),
        TransitGatewayAttachmentId: v.string(),
        SubnetIds: v.array(v.intersect([SubnetIdSchema, v.any()])),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('AssociateTransitGatewayMulticastDomain'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssociateTransitGatewayMulticastDomain: t.procedure
    .input(
      v.object({
        Action: v.literal('AssociateTransitGatewayMulticastDomain'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
