import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SubnetIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDisassociateTransitGatewayMulticastDomainRouter = t.router({
  getActionDisassociateTransitGatewayMulticastDomain: t.procedure
    .input(
      z.object({
        TransitGatewayMulticastDomainId: z.string(),
        TransitGatewayAttachmentId: z.string(),
        SubnetIds: z.array(z.intersection(SubnetIdSchema, z.any())),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DisassociateTransitGatewayMulticastDomain'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisassociateTransitGatewayMulticastDomain: t.procedure
    .input(
      z.object({
        Action: z.literal('DisassociateTransitGatewayMulticastDomain'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
