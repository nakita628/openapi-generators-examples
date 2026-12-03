import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { NetworkInterfaceIdSchema } from '../components'

const t = initTRPC.create()

export const ActionRegisterTransitGatewayMulticastGroupSourcesRouter = t.router({
  getActionRegisterTransitGatewayMulticastGroupSources: t.procedure
    .input(
      v.object({
        TransitGatewayMulticastDomainId: v.string(),
        GroupIpAddress: v.optional(v.string()),
        NetworkInterfaceIds: v.array(v.intersect([NetworkInterfaceIdSchema, v.any()])),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('RegisterTransitGatewayMulticastGroupSources'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRegisterTransitGatewayMulticastGroupSources: t.procedure
    .input(
      v.object({
        Action: v.literal('RegisterTransitGatewayMulticastGroupSources'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
