import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteGlobalReplicationGroupRouter = t.router({
  getActionDeleteGlobalReplicationGroup: t.procedure
    .input(
      v.object({
        GlobalReplicationGroupId: v.string(),
        RetainPrimaryReplicationGroup: v.boolean(),
        Action: v.literal('DeleteGlobalReplicationGroup'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteGlobalReplicationGroup: t.procedure
    .input(
      v.object({
        Action: v.literal('DeleteGlobalReplicationGroup'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
