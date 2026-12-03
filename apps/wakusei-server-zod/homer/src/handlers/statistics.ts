import { os } from '@orpc/server'
import * as z from 'zod'
import {
  StatisticDbResponseSchema,
  StatisticMeasurementsResponseSchema,
  StatisticMetricsResponseSchema,
  StatisticQuerySchema,
  StatisticResponseSchema,
  StatisticTagsResponseSchema,
} from '../components'

export const postStatisticsQuery = os
  .route({
    method: 'POST',
    path: '/statistics/query',
    tags: ['Statistics'],
    summary: 'Statistics query',
    description:
      'Executes a read-only SQL query for Grafana-style statistics panels.\nEach `rawquery` in the request body is validated before execution (same\nrules as `POST /api/v4/query`): allowed statement types include SELECT,\nWITH, SHOW, DESCRIBE, EXPLAIN, PRAGMA; semicolons and DML/DDL are rejected.\n',
    successDescription: 'Response',
  })
  .input(StatisticQuerySchema)
  .output(StatisticResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatisticsDatabases = os
  .route({
    method: 'GET',
    path: '/statistics/databases',
    tags: ['Statistics'],
    summary: 'Statistics databases',
    successDescription: 'Databases',
  })
  .input(
    z.object({
      'page[limit]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      'page[cursor]': z.string().exactOptional(),
      sort: z.string().exactOptional(),
    }),
  )
  .output(StatisticDbResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatisticsMeasurements = os
  .route({
    method: 'GET',
    path: '/statistics/measurements',
    tags: ['Statistics'],
    summary: 'Measurements by DB',
    successDescription: 'Measurements',
  })
  .input(
    z.object({
      db: z.string(),
      'page[limit]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      'page[cursor]': z.string().exactOptional(),
      sort: z.string().exactOptional(),
    }),
  )
  .output(StatisticMeasurementsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatisticsMetrics = os
  .route({
    method: 'GET',
    path: '/statistics/metrics',
    tags: ['Statistics'],
    summary: 'Metrics by DB',
    successDescription: 'Metrics',
  })
  .input(
    z.object({
      db: z.string(),
      'page[limit]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      'page[cursor]': z.string().exactOptional(),
      sort: z.string().exactOptional(),
    }),
  )
  .output(StatisticMetricsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatisticsTags = os
  .route({
    method: 'GET',
    path: '/statistics/tags',
    tags: ['Statistics'],
    summary: 'Tags by DB',
    successDescription: 'Tags',
  })
  .input(
    z.object({
      db: z.string(),
      'page[limit]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      'page[cursor]': z.string().exactOptional(),
      sort: z.string().exactOptional(),
    }),
  )
  .output(StatisticTagsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
