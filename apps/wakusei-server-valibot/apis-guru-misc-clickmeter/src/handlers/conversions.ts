import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ApiCoreDtoAggregatedAggregatedResultSchema,
  ApiCoreDtoClickStreamHitListPageSchema,
  ApiCoreDtoConversionsConversionSchema,
  ApiCoreRequestsPatchBodySchema,
  ApiCoreResponsesCountResponceSchema,
  ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
  ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
  ApiCoreResponsesEntityUriSystemInt64Schema,
} from '../components'

export const getConversions = os
  .route({
    method: 'GET',
    path: '/conversions',
    tags: ['Conversions'],
    summary: 'Retrieve a list of conversions',
  })
  .input(
    v.object({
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
      status: v.optional(v.picklist(['deleted', 'active'])),
      textSearch: v.optional(v.string()),
      createdAfter: v.optional(v.string()),
      createdBefore: v.optional(v.string()),
    }),
  )
  .output(ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConversions = os
  .route({
    method: 'POST',
    path: '/conversions',
    tags: ['Conversions'],
    summary: 'Create a conversion',
  })
  .input(ApiCoreDtoConversionsConversionSchema)
  .output(ApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversionsAggregatedList = os
  .route({
    method: 'GET',
    path: '/conversions/aggregated/list',
    tags: ['Conversions'],
    summary:
      'Retrieve statistics about this customer for a timeframe related to a subset of conversions grouped by some temporal entity (day/week/month)',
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
      groupBy: v.optional(v.picklist(['week', 'month'])),
    }),
  )
  .output(ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversionsCount = os
  .route({
    method: 'GET',
    path: '/conversions/count',
    tags: ['Conversions'],
    summary: 'Retrieve a count of conversions',
  })
  .input(
    v.object({
      status: v.optional(v.picklist(['deleted', 'active'])),
      textSearch: v.optional(v.string()),
      createdAfter: v.optional(v.string()),
      createdBefore: v.optional(v.string()),
    }),
  )
  .output(ApiCoreResponsesCountResponceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversionsConversionId = os
  .route({
    method: 'GET',
    path: '/conversions/{conversionId}',
    tags: ['Conversions'],
    summary: 'Retrieve conversion specified by id',
  })
  .input(
    v.object({
      conversionId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(ApiCoreDtoConversionsConversionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConversionsConversionId = os
  .route({
    method: 'POST',
    path: '/conversions/{conversionId}',
    tags: ['Conversions'],
    summary: 'Update conversion specified by id',
  })
  .input(
    v.object({
      conversionId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      code: v.optional(v.string()),
      creationDate: v.optional(
        v.pipe(
          v.string(),
          v.description(' (A date in "YmdHis" format)'),
          v.metadata({ examples: ['20120203120530'] }),
        ),
      ),
      deleted: v.optional(v.boolean()),
      description: v.optional(v.string()),
      id: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      name: v.optional(v.string()),
      protocol: v.optional(v.picklist(['Http', 'Https'])),
      value: v.optional(v.number()),
    }),
  )
  .output(ApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConversionsConversionId = os
  .route({
    method: 'DELETE',
    path: '/conversions/{conversionId}',
    tags: ['Conversions'],
    summary: 'Delete conversion specified by id',
  })
  .input(
    v.object({
      conversionId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(ApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversionsConversionIdAggregated = os
  .route({
    method: 'GET',
    path: '/conversions/{conversionId}/aggregated',
    tags: ['Conversions'],
    summary: 'Retrieve statistics about this conversion for a timeframe',
  })
  .input(
    v.object({
      conversionId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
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
      tag: v.optional(v.string()),
      favourite: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      hourly: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(ApiCoreDtoAggregatedAggregatedResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversionsConversionIdAggregatedList = os
  .route({
    method: 'GET',
    path: '/conversions/{conversionId}/aggregated/list',
    tags: ['Conversions'],
    summary:
      'Retrieve statistics about this conversion for a timeframe grouped by some temporal entity (day/week/month)',
  })
  .input(
    v.object({
      conversionId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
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

export const getConversionsConversionIdDatapoints = os
  .route({
    method: 'GET',
    path: '/conversions/{conversionId}/datapoints',
    tags: ['Conversions'],
    summary: 'Retrieve a list of datapoints connected to this conversion',
  })
  .input(
    v.object({
      conversionId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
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
      type: v.optional(v.picklist(['tp', 'tl'])),
      status: v.optional(v.picklist(['deleted', 'active', 'paused', 'spam'])),
      tags: v.optional(v.string()),
      textSearch: v.optional(v.string()),
      createdAfter: v.optional(v.string()),
      createdBefore: v.optional(v.string()),
    }),
  )
  .output(ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConversionsConversionIdDatapointsBatchPatch = os
  .route({
    method: 'PUT',
    path: '/conversions/{conversionId}/datapoints/batch/patch',
    tags: ['Conversions'],
    summary: 'Modify the association between a conversion and multiple datapoints',
  })
  .input(
    v.object({
      conversionId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      PatchRequests: v.optional(v.array(ApiCoreRequestsPatchBodySchema)),
    }),
  )
  .output(ApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversionsConversionIdDatapointsCount = os
  .route({
    method: 'GET',
    path: '/conversions/{conversionId}/datapoints/count',
    tags: ['Conversions'],
    summary: 'Retrieve a count of datapoints connected to this conversion',
  })
  .input(
    v.object({
      conversionId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      type: v.optional(v.string()),
      status: v.optional(v.string()),
      tags: v.optional(v.string()),
      textSearch: v.optional(v.string()),
      createdAfter: v.optional(v.string()),
      createdBefore: v.optional(v.string()),
    }),
  )
  .output(ApiCoreResponsesCountResponceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConversionsConversionIdDatapointsPatch = os
  .route({
    method: 'PUT',
    path: '/conversions/{conversionId}/datapoints/patch',
    tags: ['Conversions'],
    summary: 'Modify the association between a conversion and a datapoint',
  })
  .input(
    v.object({
      conversionId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      Action: v.optional(v.string()),
      Id: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      ReplaceId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  )
  .output(ApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversionsConversionIdHits = os
  .route({
    method: 'GET',
    path: '/conversions/{conversionId}/hits',
    tags: ['Conversions'],
    summary: 'Retrieve the list of events related to this conversion.',
  })
  .input(
    v.object({
      conversionId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      timeframe: v.picklist([
        'yesterday',
        'last7',
        'last30',
        'lastmonth',
        'currentmonth',
        'previousmonth',
        'last90',
        'last120',
        'last180',
        'custom',
      ]),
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
      offset: v.optional(v.string()),
      fromDay: v.optional(v.string()),
      toDay: v.optional(v.string()),
      filter: v.optional(v.picklist(['spiders', 'uniques', 'nonuniques', 'conversions'])),
    }),
  )
  .output(ApiCoreDtoClickStreamHitListPageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConversionsConversionIdNotes = os
  .route({
    method: 'PUT',
    path: '/conversions/{conversionId}/notes',
    tags: ['Conversions'],
    summary: 'Fast patch the "notes" field of a conversion',
  })
  .input(
    v.object({
      conversionId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      Text: v.optional(v.string()),
    }),
  )
  .output(ApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
