import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteDBClusterParameterGroupRouter = t.router({
  getActionDeleteDBClusterParameterGroup: t.procedure
    .input(
      v.object({
        DBClusterParameterGroupName: v.string(),
        Action: v.literal('DeleteDBClusterParameterGroup'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteDBClusterParameterGroup: t.procedure
    .input(
      v.object({
        Action: v.literal('DeleteDBClusterParameterGroup'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
