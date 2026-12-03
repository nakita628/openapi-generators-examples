import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': ClusterStatusSchema,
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
    type({
      'details_level?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    }),
  )
  .output(
    type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': DistributedTelemetryDataSchema,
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
    type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': 'boolean',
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
    type({
      peer_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
