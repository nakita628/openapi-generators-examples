import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NetworkInterfaceIdSchema } from '../components'

const t = initTRPC.create()

export const ActionRegisterTransitGatewayMulticastGroupMembersRouter = t.router({
  getActionRegisterTransitGatewayMulticastGroupMembers: t.procedure
    .input(
      z.object({
        TransitGatewayMulticastDomainId: z.string(),
        GroupIpAddress: z.string().exactOptional(),
        NetworkInterfaceIds: z.array(z.intersection(NetworkInterfaceIdSchema, z.any())),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('RegisterTransitGatewayMulticastGroupMembers'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRegisterTransitGatewayMulticastGroupMembers: t.procedure
    .input(
      z.object({
        Action: z.literal('RegisterTransitGatewayMulticastGroupMembers'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
