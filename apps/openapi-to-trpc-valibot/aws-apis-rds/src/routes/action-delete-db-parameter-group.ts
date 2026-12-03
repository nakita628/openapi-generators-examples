import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteDBParameterGroupRouter = t.router({
  getActionDeleteDBParameterGroup: t.procedure
    .input(
      v.object({
        DBParameterGroupName: v.string(),
        Action: v.literal('DeleteDBParameterGroup'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteDBParameterGroup: t.procedure
    .input(
      v.object({ Action: v.literal('DeleteDBParameterGroup'), Version: v.literal('2014-10-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
