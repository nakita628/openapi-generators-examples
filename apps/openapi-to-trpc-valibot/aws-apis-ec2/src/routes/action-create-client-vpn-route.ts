import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionCreateClientVpnRouteRouter = t.router({
  getActionCreateClientVpnRoute: t.procedure
    .input(
      v.object({
        ClientVpnEndpointId: v.string(),
        DestinationCidrBlock: v.string(),
        TargetVpcSubnetId: v.string(),
        Description: v.optional(v.string()),
        ClientToken: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('CreateClientVpnRoute'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateClientVpnRoute: t.procedure
    .input(
      v.object({ Action: v.literal('CreateClientVpnRoute'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
