import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      ReplicationGroupId: type('string'),
      NodeGroupCount: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      ApplyImmediately: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ReshardingConfiguration?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(ReshardingConfigurationSchema).and('unknown')).array(),
      ),
      'NodeGroupsToRemove?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(AllowedNodeGroupIdSchema).and('unknown')).array(),
      ),
      'NodeGroupsToRetain?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(AllowedNodeGroupIdSchema).and('unknown')).array(),
      ),
      Action: type("'ModifyReplicationGroupShardConfiguration'"),
      Version: type("'2015-02-02'"),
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
    type({
      Action: type("'ModifyReplicationGroupShardConfiguration'"),
      Version: type("'2015-02-02'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
