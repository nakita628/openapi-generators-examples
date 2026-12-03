import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionRejectTransitGatewayMulticastDomainAssociationsRouter = t.router({
  getActionRejectTransitGatewayMulticastDomainAssociations: t.procedure
    .input(
      v.object({
        TransitGatewayMulticastDomainId: v.optional(v.string()),
        TransitGatewayAttachmentId: v.optional(v.string()),
        SubnetIds: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('RejectTransitGatewayMulticastDomainAssociations'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRejectTransitGatewayMulticastDomainAssociations: t.procedure
    .input(
      v.object({
        Action: v.literal('RejectTransitGatewayMulticastDomainAssociations'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
