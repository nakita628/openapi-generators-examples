import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteDBClusterParameterGroupRouter = t.router({
  getActionDeleteDBClusterParameterGroup: t.procedure
    .input(
      z.object({
        DBClusterParameterGroupName: z.string(),
        Action: z.literal('DeleteDBClusterParameterGroup'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteDBClusterParameterGroup: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteDBClusterParameterGroup'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
