import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      ReplicationGroupId: v.string(),
      NodeGroupCount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      ApplyImmediately: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      ReshardingConfiguration: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([ReshardingConfigurationSchema, v.any()])),
        ),
      ),
      NodeGroupsToRemove: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([AllowedNodeGroupIdSchema, v.any()])),
        ),
      ),
      NodeGroupsToRetain: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([AllowedNodeGroupIdSchema, v.any()])),
        ),
      ),
      Action: v.literal('ModifyReplicationGroupShardConfiguration'),
      Version: v.literal('2015-02-02'),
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
    v.object({
      Action: v.literal('ModifyReplicationGroupShardConfiguration'),
      Version: v.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
