import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ReplicationSchema, ReplicationsSchema } from '../components'

const t = initTRPC.create()

export const replicationsRouter = t.router({
  getReplications: t.procedure
    .input(
      v.object({
        orgID: v.string(),
        name: v.optional(v.string()),
        remoteID: v.optional(v.string()),
        localBucketID: v.optional(v.string()),
      }),
    )
    .output(ReplicationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReplications: t.procedure
    .input(
      v.object({
        validate: v.optional(v.boolean(), false),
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
        dropNonRetryableData: v.optional(v.boolean(), false),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReplicationsReplicationID: t.procedure
    .input(v.object({ replicationID: v.string() }))
    .output(ReplicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReplicationsReplicationID: t.procedure
    .input(v.object({ replicationID: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReplicationsReplicationID: t.procedure
    .input(
      v.object({
        replicationID: v.string(),
        validate: v.optional(v.boolean(), false),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReplicationsReplicationIDValidate: t.procedure
    .input(v.object({ replicationID: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
