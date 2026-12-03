import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      ReplicationGroupId: z.string(),
      NewReplicaCount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      ReplicaConfiguration: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(ConfigureShardSchema, z.any())),
        )
        .exactOptional(),
      ReplicasToRemove: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StringSchema),
        )
        .exactOptional(),
      ApplyImmediately: z.stringbool(),
      Action: z.literal('DecreaseReplicaCount'),
      Version: z.literal('2015-02-02'),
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
  .input(z.object({ Action: z.literal('DecreaseReplicaCount'), Version: z.literal('2015-02-02') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
