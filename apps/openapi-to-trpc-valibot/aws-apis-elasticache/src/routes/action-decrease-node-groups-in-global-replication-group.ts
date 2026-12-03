import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDecreaseNodeGroupsInGlobalReplicationGroupRouter = t.router({
  getActionDecreaseNodeGroupsInGlobalReplicationGroup: t.procedure
    .input(
      v.object({
        GlobalReplicationGroupId: v.string(),
        NodeGroupCount: v.pipe(v.number(), v.integer()),
        GlobalNodeGroupsToRemove: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        GlobalNodeGroupsToRetain: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        ApplyImmediately: v.boolean(),
        Action: v.literal('DecreaseNodeGroupsInGlobalReplicationGroup'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDecreaseNodeGroupsInGlobalReplicationGroup: t.procedure
    .input(
      v.object({
        Action: v.literal('DecreaseNodeGroupsInGlobalReplicationGroup'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
