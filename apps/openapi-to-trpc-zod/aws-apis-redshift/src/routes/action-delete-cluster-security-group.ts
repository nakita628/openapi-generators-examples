import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteClusterSecurityGroupRouter = t.router({
  getActionDeleteClusterSecurityGroup: t.procedure
    .input(
      z.object({
        ClusterSecurityGroupName: z.string().max(2147483647),
        Action: z.literal('DeleteClusterSecurityGroup'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteClusterSecurityGroup: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteClusterSecurityGroup'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
