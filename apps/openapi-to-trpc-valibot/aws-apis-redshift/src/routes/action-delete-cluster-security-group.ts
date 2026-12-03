import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteClusterSecurityGroupRouter = t.router({
  getActionDeleteClusterSecurityGroup: t.procedure
    .input(
      v.object({
        ClusterSecurityGroupName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        Action: v.literal('DeleteClusterSecurityGroup'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteClusterSecurityGroup: t.procedure
    .input(
      v.object({
        Action: v.literal('DeleteClusterSecurityGroup'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
