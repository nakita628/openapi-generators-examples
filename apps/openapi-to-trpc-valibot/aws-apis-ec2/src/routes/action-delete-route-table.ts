import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteRouteTableRouter = t.router({
  getActionDeleteRouteTable: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        RouteTableId: v.string(),
        Action: v.literal('DeleteRouteTable'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteRouteTable: t.procedure
    .input(v.object({ Action: v.literal('DeleteRouteTable'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
