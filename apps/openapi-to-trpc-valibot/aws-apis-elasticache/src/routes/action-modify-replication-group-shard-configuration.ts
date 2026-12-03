import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AllowedNodeGroupIdSchema, ReshardingConfigurationSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyReplicationGroupShardConfigurationRouter = t.router({
  getActionModifyReplicationGroupShardConfiguration: t.procedure
    .input(
      v.object({
        ReplicationGroupId: v.string(),
        NodeGroupCount: v.pipe(v.number(), v.integer()),
        ApplyImmediately: v.boolean(),
        ReshardingConfiguration: v.optional(
          v.array(v.intersect([ReshardingConfigurationSchema, v.any()])),
        ),
        NodeGroupsToRemove: v.optional(v.array(v.intersect([AllowedNodeGroupIdSchema, v.any()]))),
        NodeGroupsToRetain: v.optional(v.array(v.intersect([AllowedNodeGroupIdSchema, v.any()]))),
        Action: v.literal('ModifyReplicationGroupShardConfiguration'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyReplicationGroupShardConfiguration: t.procedure
    .input(
      v.object({
        Action: v.literal('ModifyReplicationGroupShardConfiguration'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
