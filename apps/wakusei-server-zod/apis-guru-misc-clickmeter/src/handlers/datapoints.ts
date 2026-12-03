import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(20)
        .exactOptional(),
      type: z.enum(['tp', 'tl']).exactOptional(),
      status: z.enum(['deleted', 'active', 'paused', 'spam']).exactOptional(),
      tags: z.string().exactOptional(),
      textSearch: z.string().exactOptional(),
      onlyFavorites: z.stringbool().exactOptional(),
      sortBy: z.string().exactOptional(),
      sortDirection: z.enum(['asc', 'desc']).exactOptional(),
      createdAfter: z.string().exactOptional(),
      createdBefore: z.string().exactOptional(),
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
      type: z.enum(['tp', 'tl']).exactOptional(),
      fromDay: z.string().exactOptional(),
      toDay: z.string().exactOptional(),
      hourly: z.stringbool().exactOptional(),
      status: z.enum(['deleted', 'active', 'paused', 'spam']).exactOptional(),
      tag: z.string().exactOptional(),
      favourite: z.stringbool().exactOptional(),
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
    z.object({
      type: z.enum(['tp', 'tl']),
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
      status: z.enum(['deleted', 'active', 'paused', 'spam']).exactOptional(),
      tag: z.string().exactOptional(),
      favourite: z.stringbool().exactOptional(),
      groupBy: z.enum(['week', 'month']).exactOptional(),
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
    z.object({
      type: z.enum(['tp', 'tl']).exactOptional(),
      status: z.enum(['deleted', 'active', 'paused', 'spam']).exactOptional(),
      tags: z.string().exactOptional(),
      textSearch: z.string().exactOptional(),
      onlyFavorites: z.stringbool().exactOptional(),
      createdAfter: z.string().exactOptional(),
      createdBefore: z.string().exactOptional(),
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
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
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
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
      creationDate: z
        .string()
        .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
        .exactOptional(),
      encodeIp: z.boolean().exactOptional(),
      fifthConversionId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      fifthConversionName: z.string().exactOptional(),
      firstConversionId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      firstConversionName: z.string().exactOptional(),
      fourthConversionId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      fourthConversionName: z.string().exactOptional(),
      groupId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      groupName: z.string().exactOptional(),
      isPublic: z.boolean().exactOptional(),
      isSecured: z.boolean().exactOptional(),
      lightTracking: z.boolean().exactOptional(),
      name: z.string().exactOptional(),
      notes: z.string().exactOptional(),
      preferred: z.boolean().exactOptional(),
      redirectOnly: z.boolean().exactOptional(),
      secondConversionId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      secondConversionName: z.string().exactOptional(),
      status: z.enum(['Active', 'Paused', 'Abuse', 'Deleted']).exactOptional(),
      tags: z.array(ApiCoreDtoTagsTagSchema).exactOptional(),
      thirdConversionId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      thirdConversionName: z.string().exactOptional(),
      title: z.string().exactOptional(),
      trackingCode: z.string().exactOptional(),
      type: z.enum(['TrackingLink', 'TrackingPixel']).exactOptional(),
      typeTL: ApiCoreDtoDatapointsTrackingLinkSpecificsSchema.exactOptional(),
      typeTP: ApiCoreDtoDatapointsTrackingPixelSpecificsSchema.exactOptional(),
      writePermited: z.boolean().exactOptional(),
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
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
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
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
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
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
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

export const putDatapointsIdFavourite = os
  .route({
    method: 'PUT',
    path: '/datapoints/{id}/favourite',
    tags: ['DataPoints'],
    summary: 'Fast switch the "favourite" field of a datapoint',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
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
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
      timeframe: z.enum([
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
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      offset: z.string().exactOptional(),
      fromDay: z.string().exactOptional(),
      toDay: z.string().exactOptional(),
      filter: z.enum(['spiders', 'uniques', 'nonuniques', 'conversions']).exactOptional(),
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
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()), Text: z.string().exactOptional() }))
  .output(ApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
