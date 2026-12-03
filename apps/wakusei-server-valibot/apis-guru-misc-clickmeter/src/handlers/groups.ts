import { os } from '@orpc/server'
import * as v from 'valibot'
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
      status: v.optional(v.picklist(['deleted', 'active'])),
      tags: v.optional(v.string()),
      textSearch: v.optional(v.string()),
      createdAfter: v.optional(v.string()),
      createdBefore: v.optional(v.string()),
      write: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
      status: v.optional(v.picklist(['deleted', 'active'])),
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

export const getGroupsAggregatedList = os
  .route({
    method: 'GET',
    path: '/groups/aggregated/list',
    tags: ['Groups'],
    summary:
      'Retrieve statistics about all groups of this customer for a timeframe grouped by some temporal entity (day/week/month)',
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
      status: v.optional(v.string()),
      tag: v.optional(v.string()),
      favourite: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      groupBy: v.optional(v.picklist(['deleted', 'active'])),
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
    v.object({
      status: v.optional(v.picklist(['deleted', 'active'])),
      tags: v.optional(v.string()),
      textSearch: v.optional(v.string()),
      createdAfter: v.optional(v.string()),
      createdBefore: v.optional(v.string()),
      write: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(ApiCoreResponsesCountResponceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsId = os
  .route({ method: 'GET', path: '/groups/{id}', tags: ['Groups'], summary: 'Get a group' })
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
  .output(ApiCoreDtoGroupsGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupsId = os
  .route({ method: 'POST', path: '/groups/{id}', tags: ['Groups'], summary: 'Update a group' })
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
      deleted: v.optional(v.boolean()),
      isPublic: v.optional(v.boolean()),
      name: v.optional(v.string()),
      notes: v.optional(v.string()),
      preferred: v.optional(v.boolean()),
      redirectOnly: v.optional(v.boolean()),
      tags: v.optional(v.array(ApiCoreDtoTagsTagSchema)),
      writePermited: v.optional(v.boolean()),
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

export const getGroupsIdAggregated = os
  .route({
    method: 'GET',
    path: '/groups/{id}/aggregated',
    tags: ['Groups'],
    summary: 'Retrieve statistics about this group for a timeframe',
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

export const getGroupsIdAggregatedList = os
  .route({
    method: 'GET',
    path: '/groups/{id}/aggregated/list',
    tags: ['Groups'],
    summary:
      'Retrieve statistics about this group for a timeframe grouped by some temporal entity (day/week/month)',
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

export const getGroupsIdAggregatedSummary = os
  .route({
    method: 'GET',
    path: '/groups/{id}/aggregated/summary',
    tags: ['Groups'],
    summary:
      'Retrieve statistics about a subset of datapoints for a timeframe with datapoints data',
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
      type: v.optional(v.picklist(['tp', 'tl'])),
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
      textSearch: v.optional(v.string()),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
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

export const postGroupsIdDatapoints = os
  .route({
    method: 'POST',
    path: '/groups/{id}/datapoints',
    tags: ['Groups'],
    summary: 'Create a datapoint in this group',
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

export const getGroupsIdDatapointsCount = os
  .route({
    method: 'GET',
    path: '/groups/{id}/datapoints/count',
    tags: ['Groups'],
    summary: 'Count the datapoints associated to the user in this group.',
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

export const putGroupsIdFavourite = os
  .route({
    method: 'PUT',
    path: '/groups/{id}/favourite',
    tags: ['Groups'],
    summary: 'Fast switch the "favourite" field of a group',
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

export const getGroupsIdHits = os
  .route({
    method: 'GET',
    path: '/groups/{id}/hits',
    tags: ['Groups'],
    summary: 'Retrieve the list of events related to this group.',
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

export const putGroupsIdNotes = os
  .route({
    method: 'PUT',
    path: '/groups/{id}/notes',
    tags: ['Groups'],
    summary: 'Fast patch the "notes" field of a group',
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
