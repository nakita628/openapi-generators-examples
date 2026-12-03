import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteClusterSubnetGroupRouter = t.router({
  getActionDeleteClusterSubnetGroup: t.procedure
    .input(
      z.object({
        ClusterSubnetGroupName: z.string().max(2147483647),
        Action: z.literal('DeleteClusterSubnetGroup'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteClusterSubnetGroup: t.procedure
    .input(
      z.object({ Action: z.literal('DeleteClusterSubnetGroup'), Version: z.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
