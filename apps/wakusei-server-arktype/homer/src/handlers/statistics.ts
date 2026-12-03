import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page[limit]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'page[cursor]?': type('string'),
      'sort?': type('string'),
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
    type({
      db: type('string'),
      'page[limit]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'page[cursor]?': type('string'),
      'sort?': type('string'),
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
    type({
      db: type('string'),
      'page[limit]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'page[cursor]?': type('string'),
      'sort?': type('string'),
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
    type({
      db: type('string'),
      'page[limit]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'page[cursor]?': type('string'),
      'sort?': type('string'),
    }),
  )
  .output(StatisticTagsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
