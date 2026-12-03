import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteRouteRouter = t.router({
  getActionDeleteRoute: t.procedure
    .input(
      v.object({
        DestinationCidrBlock: v.optional(v.string()),
        DestinationIpv6CidrBlock: v.optional(v.string()),
        DestinationPrefixListId: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        RouteTableId: v.string(),
        Action: v.literal('DeleteRoute'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteRoute: t.procedure
    .input(v.object({ Action: v.literal('DeleteRoute'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
