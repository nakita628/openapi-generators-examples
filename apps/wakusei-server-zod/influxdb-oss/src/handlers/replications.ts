import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      orgID: z.string(),
      name: z.string().exactOptional(),
      remoteID: z.string().exactOptional(),
      localBucketID: z.string().exactOptional(),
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
    z.object({
      validate: z.stringbool().default(false).exactOptional(),
      name: z.string(),
      description: z.string().exactOptional(),
      orgID: z.string(),
      remoteID: z.string(),
      localBucketID: z.string(),
      remoteBucketID: z.string().exactOptional(),
      remoteBucketName: z.string().exactOptional(),
      maxQueueSizeBytes: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(33554430n))
        .default(67108860n),
      dropNonRetryableData: z.boolean().default(false).exactOptional(),
      maxAgeSeconds: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(0n))
        .default(604800n),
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
  .input(z.object({ replicationID: z.string() }))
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
  .input(z.object({ replicationID: z.string() }))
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
    z.object({
      replicationID: z.string(),
      validate: z.stringbool().default(false).exactOptional(),
      name: z.string().exactOptional(),
      description: z.string().exactOptional(),
      remoteID: z.string().exactOptional(),
      remoteBucketID: z.string().exactOptional(),
      remoteBucketName: z.string().exactOptional(),
      maxQueueSizeBytes: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(33554430n))
        .exactOptional(),
      dropNonRetryableData: z.boolean().exactOptional(),
      maxAgeSeconds: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(0n))
        .exactOptional(),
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
  .input(z.object({ replicationID: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
