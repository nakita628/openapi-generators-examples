import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionModifyGlobalReplicationGroupRouter = t.router({
  getActionModifyGlobalReplicationGroup: t.procedure
    .input(
      v.object({
        GlobalReplicationGroupId: v.string(),
        ApplyImmediately: v.boolean(),
        CacheNodeType: v.optional(v.string()),
        EngineVersion: v.optional(v.string()),
        CacheParameterGroupName: v.optional(v.string()),
        GlobalReplicationGroupDescription: v.optional(v.string()),
        AutomaticFailoverEnabled: v.optional(v.boolean()),
        Action: v.literal('ModifyGlobalReplicationGroup'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyGlobalReplicationGroup: t.procedure
    .input(
      v.object({
        Action: v.literal('ModifyGlobalReplicationGroup'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
