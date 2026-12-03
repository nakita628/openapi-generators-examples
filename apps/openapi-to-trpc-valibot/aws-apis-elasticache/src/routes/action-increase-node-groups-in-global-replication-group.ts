import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { RegionalConfigurationSchema } from '../components'

const t = initTRPC.create()

export const ActionIncreaseNodeGroupsInGlobalReplicationGroupRouter = t.router({
  getActionIncreaseNodeGroupsInGlobalReplicationGroup: t.procedure
    .input(
      v.object({
        GlobalReplicationGroupId: v.string(),
        NodeGroupCount: v.pipe(v.number(), v.integer()),
        RegionalConfigurations: v.optional(
          v.array(v.intersect([RegionalConfigurationSchema, v.any()])),
        ),
        ApplyImmediately: v.boolean(),
        Action: v.literal('IncreaseNodeGroupsInGlobalReplicationGroup'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionIncreaseNodeGroupsInGlobalReplicationGroup: t.procedure
    .input(
      v.object({
        Action: v.literal('IncreaseNodeGroupsInGlobalReplicationGroup'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
