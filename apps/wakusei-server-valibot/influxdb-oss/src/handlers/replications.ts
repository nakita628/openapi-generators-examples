import { os } from '@orpc/server'
import * as v from 'valibot'
import { ReplicationSchema, ReplicationsSchema } from '../components'

export const getReplications = os
  .route({
    method: 'GET',
    path: '/replications',
    tags: ['Replications'],
    summary: 'List all replications',
    successDescription: 'List of replications',
  })
  .input(
    v.object({
      orgID: v.string(),
      name: v.optional(v.string()),
      remoteID: v.optional(v.string()),
      localBucketID: v.optional(v.string()),
    }),
  )
  .output(ReplicationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReplications = os
  .route({
    method: 'POST',
    path: '/replications',
    tags: ['Replications'],
    summary: 'Register a new replication',
    successStatus: 201,
    successDescription: 'Replication saved',
  })
  .input(
    v.object({
      validate: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      name: v.string(),
      description: v.optional(v.string()),
      orgID: v.string(),
      remoteID: v.string(),
      localBucketID: v.string(),
      remoteBucketID: v.optional(v.string()),
      remoteBucketName: v.optional(v.string()),
      maxQueueSizeBytes: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(33554430n),
        ),
        67108860n,
      ),
      dropNonRetryableData: v.optional(v.optional(v.boolean(), false)),
      maxAgeSeconds: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
        604800n,
      ),
    }),
  )
  .output(ReplicationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReplicationsReplicationID = os
  .route({
    method: 'GET',
    path: '/replications/{replicationID}',
    tags: ['Replications'],
    summary: 'Retrieve a replication',
    successDescription: 'Replication',
  })
  .input(v.object({ replicationID: v.string() }))
  .output(ReplicationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReplicationsReplicationID = os
  .route({
    method: 'DELETE',
    path: '/replications/{replicationID}',
    tags: ['Replications'],
    summary: 'Delete a replication',
    successStatus: 204,
    successDescription: 'Replication deleted.',
  })
  .input(v.object({ replicationID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchReplicationsReplicationID = os
  .route({
    method: 'PATCH',
    path: '/replications/{replicationID}',
    tags: ['Replications'],
    summary: 'Update a replication',
    successDescription: 'Updated information saved',
  })
  .input(
    v.object({
      replicationID: v.string(),
      validate: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      name: v.optional(v.string()),
      description: v.optional(v.string()),
      remoteID: v.optional(v.string()),
      remoteBucketID: v.optional(v.string()),
      remoteBucketName: v.optional(v.string()),
      maxQueueSizeBytes: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(33554430n),
        ),
      ),
      dropNonRetryableData: v.optional(v.boolean()),
      maxAgeSeconds: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      ),
    }),
  )
  .output(ReplicationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReplicationsReplicationIDValidate = os
  .route({
    method: 'POST',
    path: '/replications/{replicationID}/validate',
    tags: ['Replications'],
    summary: 'Validate a replication',
    successStatus: 204,
    successDescription: 'Replication is valid',
  })
  .input(v.object({ replicationID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
