import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConfigureShardSchema, StringSchema } from '../components'

export const getActionDecreaseReplicaCount = os
  .route({
    method: 'GET',
    path: '/#Action=DecreaseReplicaCount',
    description:
      'Dynamically decreases the number of replicas in a Redis (cluster mode disabled) replication group or the number of replica nodes in one or more node groups (shards) of a Redis (cluster mode enabled) replication group. This operation is performed with no cluster down time.',
    successDescription: 'Success',
  })
  .input(
    type({
      ReplicationGroupId: type('string'),
      'NewReplicaCount?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ReplicaConfiguration?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(ConfigureShardSchema).and('unknown')).array(),
      ),
      'ReplicasToRemove?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
      ApplyImmediately: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DecreaseReplicaCount'"),
      Version: type("'2015-02-02'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDecreaseReplicaCount = os
  .route({
    method: 'POST',
    path: '/#Action=DecreaseReplicaCount',
    description:
      'Dynamically decreases the number of replicas in a Redis (cluster mode disabled) replication group or the number of replica nodes in one or more node groups (shards) of a Redis (cluster mode enabled) replication group. This operation is performed with no cluster down time.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DecreaseReplicaCount'"), Version: type("'2015-02-02'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
