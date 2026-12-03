import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      timeFrame: v.picklist([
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
      fromDay: v.optional(v.string()),
      toDay: v.optional(v.string()),
      hourly: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      onlyFavorites: v.optional(v.string()),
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
    v.object({
      timeFrame: v.picklist([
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
      fromDay: v.optional(v.string()),
      toDay: v.optional(v.string()),
      groupBy: v.optional(v.picklist(['week', 'month'])),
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
    v.object({
      timeFrame: v.picklist([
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
      fromDay: v.optional(v.string()),
      toDay: v.optional(v.string()),
      status: v.optional(v.picklist(['deleted', 'active'])),
      sortBy: v.optional(v.string()),
      sortDirection: v.optional(v.picklist(['asc', 'desc'])),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      textSearch: v.optional(v.string()),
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
    v.object({
      timeFrame: v.picklist([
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
      type: v.picklist(['tp', 'tl']),
      fromDay: v.optional(v.string()),
      toDay: v.optional(v.string()),
      status: v.optional(v.picklist(['deleted', 'active', 'paused', 'spam'])),
      tag: v.optional(v.string()),
      favourite: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      sortBy: v.optional(v.string()),
      sortDirection: v.optional(v.picklist(['asc', 'desc'])),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      groupId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      textSearch: v.optional(v.string()),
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
    v.object({
      timeFrame: v.picklist([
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
      fromDay: v.optional(v.string()),
      toDay: v.optional(v.string()),
      status: v.optional(v.picklist(['deleted', 'active'])),
      tag: v.optional(v.string()),
      favourite: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      sortBy: v.optional(v.string()),
      sortDirection: v.optional(v.picklist(['asc', 'desc'])),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      textSearch: v.optional(v.string()),
    }),
  )
  .output(ApiCoreDtoAggregatedAggregatedSummaryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
