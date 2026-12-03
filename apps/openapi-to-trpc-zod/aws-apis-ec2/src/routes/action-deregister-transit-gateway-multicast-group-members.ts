import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NetworkInterfaceIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDeregisterTransitGatewayMulticastGroupMembersRouter = t.router({
  getActionDeregisterTransitGatewayMulticastGroupMembers: t.procedure
    .input(
      z.object({
        TransitGatewayMulticastDomainId: z.string().exactOptional(),
        GroupIpAddress: z.string().exactOptional(),
        NetworkInterfaceIds: z
          .array(z.intersection(NetworkInterfaceIdSchema, z.any()))
          .exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DeregisterTransitGatewayMulticastGroupMembers'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeregisterTransitGatewayMulticastGroupMembers: t.procedure
    .input(
      z.object({
        Action: z.literal('DeregisterTransitGatewayMulticastGroupMembers'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
