import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
      time: z
        .float32()
        .meta({ description: 'Time spent to process this request', examples: [0.002] })
        .exactOptional(),
      status: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
      result: ClusterStatusSchema.exactOptional(),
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
    z.object({
      details_level: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      timeout: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(60)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
      time: z
        .float32()
        .meta({ description: 'Time spent to process this request', examples: [0.002] })
        .exactOptional(),
      status: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
      result: DistributedTelemetryDataSchema.exactOptional(),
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
    z.object({
      usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
      time: z
        .float32()
        .meta({ description: 'Time spent to process this request', examples: [0.002] })
        .exactOptional(),
      status: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
      result: z.boolean().exactOptional(),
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
    z.object({
      peer_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      timeout: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .exactOptional(),
      force: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(
    z.object({
      usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
      time: z
        .float32()
        .meta({ description: 'Time spent to process this request', examples: [0.002] })
        .exactOptional(),
      status: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
      result: z.boolean().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
