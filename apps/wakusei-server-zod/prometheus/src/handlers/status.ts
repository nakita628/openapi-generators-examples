import { os } from '@orpc/server'
import * as z from 'zod'
import {
  StatusBuildInfoOutputBodySchema,
  StatusConfigOutputBodySchema,
  StatusFlagsOutputBodySchema,
  StatusRuntimeInfoOutputBodySchema,
  StatusSelfMetricsOutputBodySchema,
  StatusTSDBBlocksOutputBodySchema,
  StatusTSDBOutputBodySchema,
  StatusWALReplayOutputBodySchema,
} from '../components'

export const getStatusConfig = os
  .route({
    method: 'GET',
    path: '/status/config',
    tags: ['status'],
    summary: 'Get status config',
    successDescription: 'Configuration retrieved successfully.',
  })
  .output(StatusConfigOutputBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatusRuntimeinfo = os
  .route({
    method: 'GET',
    path: '/status/runtimeinfo',
    tags: ['status'],
    summary: 'Get status runtimeinfo',
    successDescription: 'Runtime information retrieved successfully.',
  })
  .output(StatusRuntimeInfoOutputBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatusBuildinfo = os
  .route({
    method: 'GET',
    path: '/status/buildinfo',
    tags: ['status'],
    summary: 'Get status buildinfo',
    successDescription: 'Build information retrieved successfully.',
  })
  .output(StatusBuildInfoOutputBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatusFlags = os
  .route({
    method: 'GET',
    path: '/status/flags',
    tags: ['status'],
    summary: 'Get status flags',
    successDescription: 'Command-line flags retrieved successfully.',
  })
  .output(StatusFlagsOutputBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatusTsdb = os
  .route({
    method: 'GET',
    path: '/status/tsdb',
    tags: ['status'],
    summary: 'Get TSDB status',
    successDescription: 'TSDB status retrieved successfully.',
  })
  .input(z.object({ limit: z.coerce.bigint().pipe(z.int64()).exactOptional() }))
  .output(StatusTSDBOutputBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatusTsdbBlocks = os
  .route({
    method: 'GET',
    path: '/status/tsdb/blocks',
    tags: ['status'],
    summary: 'Get TSDB blocks information',
    successDescription: 'TSDB blocks information retrieved successfully.',
  })
  .output(StatusTSDBBlocksOutputBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatusWalreplay = os
  .route({
    method: 'GET',
    path: '/status/walreplay',
    tags: ['status'],
    summary: 'Get status walreplay',
    successDescription: 'WAL replay status retrieved successfully.',
  })
  .output(StatusWALReplayOutputBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatusSelfMetrics = os
  .route({
    method: 'GET',
    path: '/status/self_metrics',
    tags: ['status'],
    summary: 'Get Prometheus self-instrumentation metrics',
    description:
      "Returns Prometheus' own instrumentation metrics from its internal client registry, as structured JSON. Supports optional regex filtering via the metric_name_pattern parameter.",
    successDescription: 'Self metrics retrieved successfully.',
  })
  .input(z.object({ metric_name_pattern: z.string().exactOptional() }))
  .output(StatusSelfMetricsOutputBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
