import { os } from '@orpc/server'
import * as v from 'valibot'
import { ClusterStatusSchema, DistributedTelemetryDataSchema, UsageSchema } from '../components'

export const getCluster = os
  .route({
    method: 'GET',
    path: '/cluster',
    tags: ['Distributed'],
    summary: 'Get cluster status info',
    description: 'Get information about the current state and composition of the cluster',
    successDescription: 'successful operation',
  })
  .output(
    v.object({
      usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
      time: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Time spent to process this request'),
          v.metadata({ examples: [0.002] }),
        ),
      ),
      status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
      result: v.optional(ClusterStatusSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClusterTelemetry = os
  .route({
    method: 'GET',
    path: '/cluster/telemetry',
    tags: ['Distributed'],
    summary: 'Collect cluster telemetry data',
    description:
      'Get telemetry data, from the point of view of the cluster. This includes peers info, collections info, shard transfers, and resharding status',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      details_level: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      timeout: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '60',
          ),
          v.metadata({ default: 60 }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
      time: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Time spent to process this request'),
          v.metadata({ examples: [0.002] }),
        ),
      ),
      status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
      result: v.optional(DistributedTelemetryDataSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClusterRecover = os
  .route({
    method: 'POST',
    path: '/cluster/recover',
    tags: ['Distributed'],
    summary: 'Tries to recover current peer Raft state.',
    successDescription: 'successful operation',
  })
  .output(
    v.object({
      usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
      time: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Time spent to process this request'),
          v.metadata({ examples: [0.002] }),
        ),
      ),
      status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
      result: v.optional(v.boolean()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteClusterPeerPeerId = os
  .route({
    method: 'DELETE',
    path: '/cluster/peer/{peer_id}',
    tags: ['Distributed'],
    summary: 'Remove peer from the cluster',
    description:
      'Tries to remove peer from the cluster. Will return an error if peer has shards on it.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      peer_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      timeout: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
      force: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(
    v.object({
      usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
      time: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Time spent to process this request'),
          v.metadata({ examples: [0.002] }),
        ),
      ),
      status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
      result: v.optional(v.boolean()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
