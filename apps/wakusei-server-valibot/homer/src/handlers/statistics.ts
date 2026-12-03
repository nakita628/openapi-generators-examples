import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      'page[limit]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
      ),
      'page[cursor]': v.optional(v.string()),
      sort: v.optional(v.string()),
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
    v.object({
      db: v.string(),
      'page[limit]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
      ),
      'page[cursor]': v.optional(v.string()),
      sort: v.optional(v.string()),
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
    v.object({
      db: v.string(),
      'page[limit]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
      ),
      'page[cursor]': v.optional(v.string()),
      sort: v.optional(v.string()),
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
    v.object({
      db: v.string(),
      'page[limit]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
      ),
      'page[cursor]': v.optional(v.string()),
      sort: v.optional(v.string()),
    }),
  )
  .output(StatisticTagsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
