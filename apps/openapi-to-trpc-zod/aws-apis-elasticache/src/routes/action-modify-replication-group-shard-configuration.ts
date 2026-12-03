import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AllowedNodeGroupIdSchema, ReshardingConfigurationSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyReplicationGroupShardConfigurationRouter = t.router({
  getActionModifyReplicationGroupShardConfiguration: t.procedure
    .input(
      z.object({
        ReplicationGroupId: z.string(),
        NodeGroupCount: z.int(),
        ApplyImmediately: z.boolean(),
        ReshardingConfiguration: z
          .array(z.intersection(ReshardingConfigurationSchema, z.any()))
          .exactOptional(),
        NodeGroupsToRemove: z
          .array(z.intersection(AllowedNodeGroupIdSchema, z.any()))
          .exactOptional(),
        NodeGroupsToRetain: z
          .array(z.intersection(AllowedNodeGroupIdSchema, z.any()))
          .exactOptional(),
        Action: z.literal('ModifyReplicationGroupShardConfiguration'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyReplicationGroupShardConfiguration: t.procedure
    .input(
      z.object({
        Action: z.literal('ModifyReplicationGroupShardConfiguration'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
