import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ApiCoreDtoAggregatedAggregatedResultSchema,
  ApiCoreDtoAggregatedAggregatedSummaryResultSchema,
  ApiCoreDtoClickStreamHitListPageSchema,
  ApiCoreDtoDatapointsTrackingLinkSpecificsSchema,
  ApiCoreDtoDatapointsTrackingPixelSpecificsSchema,
  ApiCoreDtoGroupsGroupSchema,
  ApiCoreDtoTagsTagSchema,
  ApiCoreResponsesCountResponceSchema,
  ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
  ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
  ApiCoreResponsesEntityUriSystemInt64Schema,
} from '../components'

export const getGroups = os
  .route({
    method: 'GET',
    path: '/groups',
    tags: ['Groups'],
    summary: 'List of all the groups associated to the user.',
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
      status: z.enum(['deleted', 'active']).exactOptional(),
      tags: z.string().exactOptional(),
      textSearch: z.string().exactOptional(),
      createdAfter: z.string().exactOptional(),
      createdBefore: z.string().exactOptional(),
      write: z.stringbool().exactOptional(),
    }),
  )
  .output(ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroups = os
  .route({ method: 'POST', path: '/groups', tags: ['Groups'], summary: 'Create a group' })
  .input(ApiCoreDtoGroupsGroupSchema)
  .output(ApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsAggregated = os
  .route({
    method: 'GET',
    path: '/groups/aggregated',
    tags: ['Groups'],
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
      fromDay: z.string().exactOptional(),
      toDay: z.string().exactOptional(),
      hourly: z.stringbool().exactOptional(),
      status: z.enum(['deleted', 'active']).exactOptional(),
      tag: z.string().exactOptional(),
      favourite: z.stringbool().exactOptional(),
    }),
  )
  .output(ApiCoreDtoAggregatedAggregatedResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsAggregatedList = os
  .route({
    method: 'GET',
    path: '/groups/aggregated/list',
    tags: ['Groups'],
    summary:
      'Retrieve statistics about all groups of this customer for a timeframe grouped by some temporal entity (day/week/month)',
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
      status: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      favourite: z.stringbool().exactOptional(),
      groupBy: z.enum(['deleted', 'active']).exactOptional(),
    }),
  )
  .output(ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsCount = os
  .route({
    method: 'GET',
    path: '/groups/count',
    tags: ['Groups'],
    summary: 'Count the groups associated to the user.',
  })
  .input(
    z.object({
      status: z.enum(['deleted', 'active']).exactOptional(),
      tags: z.string().exactOptional(),
      textSearch: z.string().exactOptional(),
      createdAfter: z.string().exactOptional(),
      createdBefore: z.string().exactOptional(),
      write: z.stringbool().exactOptional(),
    }),
  )
  .output(ApiCoreResponsesCountResponceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsId = os
  .route({ method: 'GET', path: '/groups/{id}', tags: ['Groups'], summary: 'Get a group' })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(ApiCoreDtoGroupsGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupsId = os
  .route({ method: 'POST', path: '/groups/{id}', tags: ['Groups'], summary: 'Update a group' })
  .input(
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
      creationDate: z
        .string()
        .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
        .exactOptional(),
      deleted: z.boolean().exactOptional(),
      isPublic: z.boolean().exactOptional(),
      name: z.string().exactOptional(),
      notes: z.string().exactOptional(),
      preferred: z.boolean().exactOptional(),
      redirectOnly: z.boolean().exactOptional(),
      tags: z.array(ApiCoreDtoTagsTagSchema).exactOptional(),
      writePermited: z.boolean().exactOptional(),
    }),
  )
  .output(ApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGroupsId = os
  .route({
    method: 'DELETE',
    path: '/groups/{id}',
    tags: ['Groups'],
    summary: 'Delete group specified by id',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(ApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsIdAggregated = os
  .route({
    method: 'GET',
    path: '/groups/{id}/aggregated',
    tags: ['Groups'],
    summary: 'Retrieve statistics about this group for a timeframe',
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

export const getGroupsIdAggregatedList = os
  .route({
    method: 'GET',
    path: '/groups/{id}/aggregated/list',
    tags: ['Groups'],
    summary:
      'Retrieve statistics about this group for a timeframe grouped by some temporal entity (day/week/month)',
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

export const getGroupsIdAggregatedSummary = os
  .route({
    method: 'GET',
    path: '/groups/{id}/aggregated/summary',
    tags: ['Groups'],
    summary:
      'Retrieve statistics about a subset of datapoints for a timeframe with datapoints data',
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
      type: z.enum(['tp', 'tl']).exactOptional(),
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
        .default(0)
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(20)
        .exactOptional(),
      textSearch: z.string().exactOptional(),
    }),
  )
  .output(ApiCoreDtoAggregatedAggregatedSummaryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsIdDatapoints = os
  .route({
    method: 'GET',
    path: '/groups/{id}/datapoints',
    tags: ['Groups'],
    summary: 'List of all the datapoints associated to the user in this group.',
  })
  .input(
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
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

export const postGroupsIdDatapoints = os
  .route({
    method: 'POST',
    path: '/groups/{id}/datapoints',
    tags: ['Groups'],
    summary: 'Create a datapoint in this group',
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

export const getGroupsIdDatapointsCount = os
  .route({
    method: 'GET',
    path: '/groups/{id}/datapoints/count',
    tags: ['Groups'],
    summary: 'Count the datapoints associated to the user in this group.',
  })
  .input(
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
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

export const putGroupsIdFavourite = os
  .route({
    method: 'PUT',
    path: '/groups/{id}/favourite',
    tags: ['Groups'],
    summary: 'Fast switch the "favourite" field of a group',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(ApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsIdHits = os
  .route({
    method: 'GET',
    path: '/groups/{id}/hits',
    tags: ['Groups'],
    summary: 'Retrieve the list of events related to this group.',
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

export const putGroupsIdNotes = os
  .route({
    method: 'PUT',
    path: '/groups/{id}/notes',
    tags: ['Groups'],
    summary: 'Fast patch the "notes" field of a group',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()), Text: z.string().exactOptional() }))
  .output(ApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
