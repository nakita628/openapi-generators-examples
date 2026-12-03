import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDescribeGlobalReplicationGroupsRouter = t.router({
  getActionDescribeGlobalReplicationGroups: t.procedure
    .input(
      v.object({
        GlobalReplicationGroupId: v.optional(v.string()),
        MaxRecords: v.optional(v.pipe(v.number(), v.integer())),
        Marker: v.optional(v.string()),
        ShowMemberInfo: v.optional(v.boolean()),
        Action: v.literal('DescribeGlobalReplicationGroups'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeGlobalReplicationGroups: t.procedure
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeGlobalReplicationGroups'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
