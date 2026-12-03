import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConfigureShardSchema } from '../components'

export const getActionIncreaseReplicaCount = os
  .route({
    method: 'GET',
    path: '/#Action=IncreaseReplicaCount',
    description:
      'Dynamically increases the number of replicas in a Redis (cluster mode disabled) replication group or the number of replica nodes in one or more node groups (shards) of a Redis (cluster mode enabled) replication group. This operation is performed with no cluster down time.',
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
      ApplyImmediately: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'IncreaseReplicaCount'"),
      Version: type("'2015-02-02'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionIncreaseReplicaCount = os
  .route({
    method: 'POST',
    path: '/#Action=IncreaseReplicaCount',
    description:
      'Dynamically increases the number of replicas in a Redis (cluster mode disabled) replication group or the number of replica nodes in one or more node groups (shards) of a Redis (cluster mode enabled) replication group. This operation is performed with no cluster down time.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'IncreaseReplicaCount'"), Version: type("'2015-02-02'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
