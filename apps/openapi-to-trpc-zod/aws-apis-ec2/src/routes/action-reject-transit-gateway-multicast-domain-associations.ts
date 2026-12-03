import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionRejectTransitGatewayMulticastDomainAssociationsRouter = t.router({
  getActionRejectTransitGatewayMulticastDomainAssociations: t.procedure
    .input(
      z.object({
        TransitGatewayMulticastDomainId: z.string().exactOptional(),
        TransitGatewayAttachmentId: z.string().exactOptional(),
        SubnetIds: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('RejectTransitGatewayMulticastDomainAssociations'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRejectTransitGatewayMulticastDomainAssociations: t.procedure
    .input(
      z.object({
        Action: z.literal('RejectTransitGatewayMulticastDomainAssociations'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
