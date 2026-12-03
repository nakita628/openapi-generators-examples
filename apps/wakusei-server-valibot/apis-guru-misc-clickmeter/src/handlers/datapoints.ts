import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ApiCoreDtoAggregatedAggregatedResultSchema,
  ApiCoreDtoClickStreamHitListPageSchema,
  ApiCoreDtoDatapointsDatapointSchema,
  ApiCoreDtoDatapointsTrackingLinkSpecificsSchema,
  ApiCoreDtoDatapointsTrackingPixelSpecificsSchema,
  ApiCoreDtoTagsTagSchema,
  ApiCoreRequestsDatapointsBatchSchema,
  ApiCoreRequestsDeleteBatchSchema,
  ApiCoreResponsesCountResponceSchema,
  ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
  ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
  ApiCoreResponsesEntityUriSystemInt64Schema,
  ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema,
} from '../components'

export const getDatapoints = os
  .route({
    method: 'GET',
    path: '/datapoints',
    tags: ['DataPoints'],
    summary: 'List of all the datapoints associated to the user',
  })
  .input(
    v.object({
      offset: v.optional(
        v.pipe(
          v.optional(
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
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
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
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      type: v.optional(v.picklist(['tp', 'tl'])),
      status: v.optional(v.picklist(['deleted', 'active', 'paused', 'spam'])),
      tags: v.optional(v.string()),
      textSearch: v.optional(v.string()),
      onlyFavorites: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      sortBy: v.optional(v.string()),
      sortDirection: v.optional(v.picklist(['asc', 'desc'])),
      createdAfter: v.optional(v.string()),
      createdBefore: v.optional(v.string()),
    }),
  )
  .output(ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDatapoints = os
  .route({
    method: 'POST',
    path: '/datapoints',
    tags: ['DataPoints'],
    summary: 'Create a datapoint',
  })
  .input(ApiCoreDtoDatapointsDatapointSchema)
  .output(ApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDatapointsAggregated = os
  .route({
    method: 'GET',
    path: '/datapoints/aggregated',
    tags: ['DataPoints'],
    summary: 'Retrieve statistics about this customer for a timeframe by groups',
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
      type: v.optional(v.picklist(['tp', 'tl'])),
      fromDay: v.optional(v.string()),
      toDay: v.optional(v.string()),
      hourly: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      status: v.optional(v.picklist(['deleted', 'active', 'paused', 'spam'])),
      tag: v.optional(v.string()),
      favourite: v.optional(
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

export const getDatapointsAggregatedList = os
  .route({
    method: 'GET',
    path: '/datapoints/aggregated/list',
    tags: ['DataPoints'],
    summary:
      'Retrieve statistics about all datapoints of this customer for a timeframe grouped by some temporal entity (day/week/month)',
  })
  .input(
    v.object({
      type: v.picklist(['tp', 'tl']),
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
      status: v.optional(v.picklist(['deleted', 'active', 'paused', 'spam'])),
      tag: v.optional(v.string()),
      favourite: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      groupBy: v.optional(v.picklist(['week', 'month'])),
    }),
  )
  .output(ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDatapointsBatch = os
  .route({
    method: 'POST',
    path: '/datapoints/batch',
    tags: ['DataPoints'],
    summary: 'Update multiple datapoints',
  })
  .input(ApiCoreRequestsDatapointsBatchSchema)
  .output(ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDatapointsBatch = os
  .route({
    method: 'PUT',
    path: '/datapoints/batch',
    tags: ['DataPoints'],
    summary: 'Create multiple datapoints',
  })
  .input(ApiCoreRequestsDatapointsBatchSchema)
  .output(ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDatapointsBatch = os
  .route({
    method: 'DELETE',
    path: '/datapoints/batch',
    tags: ['DataPoints'],
    summary: 'Delete multiple datapoints',
  })
  .input(ApiCoreRequestsDeleteBatchSchema)
  .output(ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDatapointsCount = os
  .route({
    method: 'GET',
    path: '/datapoints/count',
    tags: ['DataPoints'],
    summary: 'Count the datapoints associated to the user',
  })
  .input(
    v.object({
      type: v.optional(v.picklist(['tp', 'tl'])),
      status: v.optional(v.picklist(['deleted', 'active', 'paused', 'spam'])),
      tags: v.optional(v.string()),
      textSearch: v.optional(v.string()),
      onlyFavorites: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      createdAfter: v.optional(v.string()),
      createdBefore: v.optional(v.string()),
    }),
  )
  .output(ApiCoreResponsesCountResponceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDatapointsId = os
  .route({
    method: 'GET',
    path: '/datapoints/{id}',
    tags: ['DataPoints'],
    summary: 'Get a datapoint',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(ApiCoreDtoDatapointsDatapointSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDatapointsId = os
  .route({
    method: 'POST',
    path: '/datapoints/{id}',
    tags: ['DataPoints'],
    summary: 'Update a datapoint',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      creationDate: v.optional(
        v.pipe(
          v.string(),
          v.description(' (A date in "YmdHis" format)'),
          v.metadata({ examples: ['20120203120530'] }),
        ),
      ),
      encodeIp: v.optional(v.boolean()),
      fifthConversionId: v.optional(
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
      fifthConversionName: v.optional(v.string()),
      firstConversionId: v.optional(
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
      firstConversionName: v.optional(v.string()),
      fourthConversionId: v.optional(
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
      fourthConversionName: v.optional(v.string()),
      groupId: v.optional(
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
      groupName: v.optional(v.string()),
      isPublic: v.optional(v.boolean()),
      isSecured: v.optional(v.boolean()),
      lightTracking: v.optional(v.boolean()),
      name: v.optional(v.string()),
      notes: v.optional(v.string()),
      preferred: v.optional(v.boolean()),
      redirectOnly: v.optional(v.boolean()),
      secondConversionId: v.optional(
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
      secondConversionName: v.optional(v.string()),
      status: v.optional(v.picklist(['Active', 'Paused', 'Abuse', 'Deleted'])),
      tags: v.optional(v.array(ApiCoreDtoTagsTagSchema)),
      thirdConversionId: v.optional(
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
      thirdConversionName: v.optional(v.string()),
      title: v.optional(v.string()),
      trackingCode: v.optional(v.string()),
      type: v.optional(v.picklist(['TrackingLink', 'TrackingPixel'])),
      typeTL: v.optional(ApiCoreDtoDatapointsTrackingLinkSpecificsSchema),
      typeTP: v.optional(ApiCoreDtoDatapointsTrackingPixelSpecificsSchema),
      writePermited: v.optional(v.boolean()),
    }),
  )
  .output(ApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDatapointsId = os
  .route({
    method: 'DELETE',
    path: '/datapoints/{id}',
    tags: ['DataPoints'],
    summary: 'Delete a datapoint',
  })
  .input(
    v.object({
      id: v.pipe(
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

export const getDatapointsIdAggregated = os
  .route({
    method: 'GET',
    path: '/datapoints/{id}/aggregated',
    tags: ['DataPoints'],
    summary: 'Retrieve statistics about this datapoint for a timeframe',
  })
  .input(
    v.object({
      id: v.pipe(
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

export const getDatapointsIdAggregatedList = os
  .route({
    method: 'GET',
    path: '/datapoints/{id}/aggregated/list',
    tags: ['DataPoints'],
    summary:
      'Retrieve statistics about this datapoint for a timeframe grouped by some temporal entity (day/week/month)',
  })
  .input(
    v.object({
      id: v.pipe(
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

export const putDatapointsIdFavourite = os
  .route({
    method: 'PUT',
    path: '/datapoints/{id}/favourite',
    tags: ['DataPoints'],
    summary: 'Fast switch the "favourite" field of a datapoint',
  })
  .input(
    v.object({
      id: v.pipe(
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

export const getDatapointsIdHits = os
  .route({
    method: 'GET',
    path: '/datapoints/{id}/hits',
    tags: ['DataPoints'],
    summary: 'Retrieve the list of events related to this datapoint.',
  })
  .input(
    v.object({
      id: v.pipe(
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

export const putDatapointsIdNotes = os
  .route({
    method: 'PUT',
    path: '/datapoints/{id}/notes',
    tags: ['DataPoints'],
    summary: 'Fast patch the "notes" field of a datapoint',
  })
  .input(
    v.object({
      id: v.pipe(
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
