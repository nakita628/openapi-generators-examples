import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteClusterSubnetGroupRouter = t.router({
  getActionDeleteClusterSubnetGroup: t.procedure
    .input(
      v.object({
        ClusterSubnetGroupName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        Action: v.literal('DeleteClusterSubnetGroup'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteClusterSubnetGroup: t.procedure
    .input(
      v.object({ Action: v.literal('DeleteClusterSubnetGroup'), Version: v.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
