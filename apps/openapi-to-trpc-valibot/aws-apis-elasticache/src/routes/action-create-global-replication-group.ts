import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionCreateGlobalReplicationGroupRouter = t.router({
  getActionCreateGlobalReplicationGroup: t.procedure
    .input(
      v.object({
        GlobalReplicationGroupIdSuffix: v.string(),
        GlobalReplicationGroupDescription: v.optional(v.string()),
        PrimaryReplicationGroupId: v.string(),
        Action: v.literal('CreateGlobalReplicationGroup'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateGlobalReplicationGroup: t.procedure
    .input(
      v.object({
        Action: v.literal('CreateGlobalReplicationGroup'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
