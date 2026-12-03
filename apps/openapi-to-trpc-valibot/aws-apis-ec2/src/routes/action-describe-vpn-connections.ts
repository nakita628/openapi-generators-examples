import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, VpnConnectionIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeVpnConnectionsRouter = t.router({
  getActionDescribeVpnConnections: t.procedure
    .input(
      v.object({
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        VpnConnectionId: v.optional(v.array(v.intersect([VpnConnectionIdSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DescribeVpnConnections'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeVpnConnections: t.procedure
    .input(
      v.object({ Action: v.literal('DescribeVpnConnections'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
