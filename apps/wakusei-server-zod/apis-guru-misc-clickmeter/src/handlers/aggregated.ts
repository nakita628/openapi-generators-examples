import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ApiCoreDtoAggregatedAggregatedResultSchema,
  ApiCoreDtoAggregatedAggregatedSummaryResultSchema,
  ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
} from '../components'

export const getAggregated = os
  .route({
    method: 'GET',
    path: '/aggregated',
    tags: ['Aggregated'],
    summary: 'Retrieve statistics about this customer for a timeframe',
  })
  .input(
    z.object({
      timeFrame: z.enum([
        'today',
        'yesterday',
        'last7',
        'last30',
        'lastmonth',
        'currentmonth',
        'previousmonth',
        'last90',
        'last120',
        'last180',
        'last12months',
        'lastyear',
        'currentyear',
        'beginning',
        'custom',
      ]),
      fromDay: z.string().exactOptional(),
      toDay: z.string().exactOptional(),
      hourly: z.stringbool().exactOptional(),
      onlyFavorites: z.string().exactOptional(),
    }),
  )
  .output(ApiCoreDtoAggregatedAggregatedResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAggregatedList = os
  .route({
    method: 'GET',
    path: '/aggregated/list',
    tags: ['Aggregated'],
    summary:
      'Retrieve statistics about this customer for a timeframe grouped by some temporal entity (day/week/month)',
  })
  .input(
    z.object({
      timeFrame: z.enum([
        'today',
        'yesterday',
        'last7',
        'last30',
        'lastmonth',
        'currentmonth',
        'previousmonth',
        'last90',
        'last120',
        'last180',
        'last12months',
        'lastyear',
        'currentyear',
        'beginning',
        'custom',
      ]),
      fromDay: z.string().exactOptional(),
      toDay: z.string().exactOptional(),
      groupBy: z.enum(['week', 'month']).exactOptional(),
    }),
  )
  .output(ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAggregatedSummaryConversions = os
  .route({
    method: 'GET',
    path: '/aggregated/summary/conversions',
    tags: ['Aggregated'],
    summary:
      'Retrieve statistics about a subset of conversions for a timeframe with conversions data',
  })
  .input(
    z.object({
      timeFrame: z.enum([
        'today',
        'yesterday',
        'last7',
        'last30',
        'lastmonth',
        'currentmonth',
        'previousmonth',
        'last90',
        'last120',
        'last180',
        'last12months',
        'lastyear',
        'currentyear',
        'beginning',
        'custom',
      ]),
      fromDay: z.string().exactOptional(),
      toDay: z.string().exactOptional(),
      status: z.enum(['deleted', 'active']).exactOptional(),
      sortBy: z.string().exactOptional(),
      sortDirection: z.enum(['asc', 'desc']).exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      textSearch: z.string().exactOptional(),
    }),
  )
  .output(ApiCoreDtoAggregatedAggregatedSummaryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAggregatedSummaryDatapoints = os
  .route({
    method: 'GET',
    path: '/aggregated/summary/datapoints',
    tags: ['Aggregated'],
    summary:
      'Retrieve statistics about a subset of datapoints for a timeframe with datapoints data',
  })
  .input(
    z.object({
      timeFrame: z.enum([
        'today',
        'yesterday',
        'last7',
        'last30',
        'lastmonth',
        'currentmonth',
        'previousmonth',
        'last90',
        'last120',
        'last180',
        'last12months',
        'lastyear',
        'currentyear',
        'beginning',
        'custom',
      ]),
      type: z.enum(['tp', 'tl']),
      fromDay: z.string().exactOptional(),
      toDay: z.string().exactOptional(),
      status: z.enum(['deleted', 'active', 'paused', 'spam']).exactOptional(),
      tag: z.string().exactOptional(),
      favourite: z.stringbool().exactOptional(),
      sortBy: z.string().exactOptional(),
      sortDirection: z.enum(['asc', 'desc']).exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      groupId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      textSearch: z.string().exactOptional(),
    }),
  )
  .output(ApiCoreDtoAggregatedAggregatedSummaryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAggregatedSummaryGroups = os
  .route({
    method: 'GET',
    path: '/aggregated/summary/groups',
    tags: ['Aggregated'],
    summary: 'Retrieve statistics about a subset of groups for a timeframe with groups data',
  })
  .input(
    z.object({
      timeFrame: z.enum([
        'today',
        'yesterday',
        'last7',
        'last30',
        'lastmonth',
        'currentmonth',
        'previousmonth',
        'last90',
        'last120',
        'last180',
        'last12months',
        'lastyear',
        'currentyear',
        'beginning',
        'custom',
      ]),
      fromDay: z.string().exactOptional(),
      toDay: z.string().exactOptional(),
      status: z.enum(['deleted', 'active']).exactOptional(),
      tag: z.string().exactOptional(),
      favourite: z.stringbool().exactOptional(),
      sortBy: z.string().exactOptional(),
      sortDirection: z.enum(['asc', 'desc']).exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      textSearch: z.string().exactOptional(),
    }),
  )
  .output(ApiCoreDtoAggregatedAggregatedSummaryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
