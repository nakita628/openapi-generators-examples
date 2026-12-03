import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteClusterParameterGroupRouter = t.router({
  getActionDeleteClusterParameterGroup: t.procedure
    .input(
      z.object({
        ParameterGroupName: z.string().max(2147483647),
        Action: z.literal('DeleteClusterParameterGroup'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteClusterParameterGroup: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteClusterParameterGroup'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
