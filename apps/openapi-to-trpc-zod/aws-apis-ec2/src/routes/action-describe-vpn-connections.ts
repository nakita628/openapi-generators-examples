import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, VpnConnectionIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeVpnConnectionsRouter = t.router({
  getActionDescribeVpnConnections: t.procedure
    .input(
      z.object({
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        VpnConnectionId: z.array(z.intersection(VpnConnectionIdSchema, z.any())).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DescribeVpnConnections'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeVpnConnections: t.procedure
    .input(
      z.object({ Action: z.literal('DescribeVpnConnections'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
