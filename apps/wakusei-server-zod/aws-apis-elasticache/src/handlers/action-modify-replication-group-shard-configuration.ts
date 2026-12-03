import { os } from '@orpc/server'
import * as z from 'zod'
import { AllowedNodeGroupIdSchema, ReshardingConfigurationSchema } from '../components'

export const getActionModifyReplicationGroupShardConfiguration = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyReplicationGroupShardConfiguration',
    description:
      "Modifies a replication group's shards (node groups) by allowing you to add shards, remove shards, or rebalance the keyspaces among existing shards.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      ReplicationGroupId: z.string(),
      NodeGroupCount: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      ApplyImmediately: z.stringbool(),
      ReshardingConfiguration: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(ReshardingConfigurationSchema, z.any())),
        )
        .exactOptional(),
      NodeGroupsToRemove: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(AllowedNodeGroupIdSchema, z.any())),
        )
        .exactOptional(),
      NodeGroupsToRetain: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(AllowedNodeGroupIdSchema, z.any())),
        )
        .exactOptional(),
      Action: z.literal('ModifyReplicationGroupShardConfiguration'),
      Version: z.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyReplicationGroupShardConfiguration = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyReplicationGroupShardConfiguration',
    description:
      "Modifies a replication group's shards (node groups) by allowing you to add shards, remove shards, or rebalance the keyspaces among existing shards.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('ModifyReplicationGroupShardConfiguration'),
      Version: z.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
