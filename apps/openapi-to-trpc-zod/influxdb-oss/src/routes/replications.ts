import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ReplicationSchema, ReplicationsSchema } from '../components'

const t = initTRPC.create()

export const replicationsRouter = t.router({
  getReplications: t.procedure
    .input(
      z.object({
        orgID: z.string(),
        name: z.string().exactOptional(),
        remoteID: z.string().exactOptional(),
        localBucketID: z.string().exactOptional(),
      }),
    )
    .output(ReplicationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReplications: t.procedure
    .input(
      z.object({
        validate: z.boolean().default(false).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReplicationsReplicationID: t.procedure
    .input(z.object({ replicationID: z.string() }))
    .output(ReplicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReplicationsReplicationID: t.procedure
    .input(z.object({ replicationID: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReplicationsReplicationID: t.procedure
    .input(
      z.object({
        replicationID: z.string(),
        validate: z.boolean().default(false).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReplicationsReplicationIDValidate: t.procedure
    .input(z.object({ replicationID: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
