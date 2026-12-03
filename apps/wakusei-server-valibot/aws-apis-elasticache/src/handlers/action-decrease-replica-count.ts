import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      ReplicationGroupId: v.string(),
      NewReplicaCount: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      ReplicaConfiguration: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([ConfigureShardSchema, v.any()])),
        ),
      ),
      ReplicasToRemove: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(StringSchema),
        ),
      ),
      ApplyImmediately: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      Action: v.literal('DecreaseReplicaCount'),
      Version: v.literal('2015-02-02'),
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
  .input(v.object({ Action: v.literal('DecreaseReplicaCount'), Version: v.literal('2015-02-02') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
