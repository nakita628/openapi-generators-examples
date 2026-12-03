import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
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
      status: z.enum(['deleted', 'active']).exactOptional(),
      textSearch: z.string().exactOptional(),
      createdAfter: z.string().exactOptional(),
      createdBefore: z.string().exactOptional(),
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
      groupBy: z.enum(['week', 'month']).exactOptional(),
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
    z.object({
      status: z.enum(['deleted', 'active']).exactOptional(),
      textSearch: z.string().exactOptional(),
      createdAfter: z.string().exactOptional(),
      createdBefore: z.string().exactOptional(),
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
  .input(z.object({ conversionId: z.coerce.bigint().pipe(z.int64()) }))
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
    z.object({
      conversionId: z.coerce.bigint().pipe(z.int64()),
      code: z.string().exactOptional(),
      creationDate: z
        .string()
        .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
        .exactOptional(),
      deleted: z.boolean().exactOptional(),
      description: z.string().exactOptional(),
      id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      name: z.string().exactOptional(),
      protocol: z.enum(['Http', 'Https']).exactOptional(),
      value: z.number().exactOptional(),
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
  .input(z.object({ conversionId: z.coerce.bigint().pipe(z.int64()) }))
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
    z.object({
      conversionId: z.coerce.bigint().pipe(z.int64()),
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
      tag: z.string().exactOptional(),
      favourite: z.stringbool().exactOptional(),
      hourly: z.stringbool().exactOptional(),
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
    z.object({
      conversionId: z.coerce.bigint().pipe(z.int64()),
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

export const getConversionsConversionIdDatapoints = os
  .route({
    method: 'GET',
    path: '/conversions/{conversionId}/datapoints',
    tags: ['Conversions'],
    summary: 'Retrieve a list of datapoints connected to this conversion',
  })
  .input(
    z.object({
      conversionId: z.coerce.bigint().pipe(z.int64()),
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
      type: z.enum(['tp', 'tl']).exactOptional(),
      status: z.enum(['deleted', 'active', 'paused', 'spam']).exactOptional(),
      tags: z.string().exactOptional(),
      textSearch: z.string().exactOptional(),
      createdAfter: z.string().exactOptional(),
      createdBefore: z.string().exactOptional(),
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
    z.object({
      conversionId: z.coerce.bigint().pipe(z.int64()),
      PatchRequests: z.array(ApiCoreRequestsPatchBodySchema).exactOptional(),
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
    z.object({
      conversionId: z.coerce.bigint().pipe(z.int64()),
      type: z.string().exactOptional(),
      status: z.string().exactOptional(),
      tags: z.string().exactOptional(),
      textSearch: z.string().exactOptional(),
      createdAfter: z.string().exactOptional(),
      createdBefore: z.string().exactOptional(),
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
    z.object({
      conversionId: z.coerce.bigint().pipe(z.int64()),
      Action: z.string().exactOptional(),
      Id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      ReplaceId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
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
    z.object({
      conversionId: z.coerce.bigint().pipe(z.int64()),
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

export const putConversionsConversionIdNotes = os
  .route({
    method: 'PUT',
    path: '/conversions/{conversionId}/notes',
    tags: ['Conversions'],
    summary: 'Fast patch the "notes" field of a conversion',
  })
  .input(
    z.object({ conversionId: z.coerce.bigint().pipe(z.int64()), Text: z.string().exactOptional() }),
  )
  .output(ApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
