import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteClientVpnRouteRouter = t.router({
  getActionDeleteClientVpnRoute: t.procedure
    .input(
      v.object({
        ClientVpnEndpointId: v.string(),
        TargetVpcSubnetId: v.optional(v.string()),
        DestinationCidrBlock: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DeleteClientVpnRoute'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteClientVpnRoute: t.procedure
    .input(
      v.object({ Action: v.literal('DeleteClientVpnRoute'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
