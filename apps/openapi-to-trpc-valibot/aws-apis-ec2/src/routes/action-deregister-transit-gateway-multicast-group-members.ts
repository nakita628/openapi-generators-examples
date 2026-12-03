import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { NetworkInterfaceIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDeregisterTransitGatewayMulticastGroupMembersRouter = t.router({
  getActionDeregisterTransitGatewayMulticastGroupMembers: t.procedure
    .input(
      v.object({
        TransitGatewayMulticastDomainId: v.optional(v.string()),
        GroupIpAddress: v.optional(v.string()),
        NetworkInterfaceIds: v.optional(v.array(v.intersect([NetworkInterfaceIdSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DeregisterTransitGatewayMulticastGroupMembers'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeregisterTransitGatewayMulticastGroupMembers: t.procedure
    .input(
      v.object({
        Action: v.literal('DeregisterTransitGatewayMulticastGroupMembers'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
