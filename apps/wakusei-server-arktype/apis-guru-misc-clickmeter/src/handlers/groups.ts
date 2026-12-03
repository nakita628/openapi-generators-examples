import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'status?': type("'deleted' | 'active'"),
      'tags?': type('string'),
      'textSearch?': type('string'),
      'createdAfter?': type('string'),
      'createdBefore?': type('string'),
      'write?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      timeFrame: type(
        "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
      ),
      'fromDay?': type('string'),
      'toDay?': type('string'),
      'hourly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'status?': type("'deleted' | 'active'"),
      'tag?': type('string'),
      'favourite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      timeFrame: type(
        "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
      ),
      'fromDay?': type('string'),
      'toDay?': type('string'),
      'status?': type('string'),
      'tag?': type('string'),
      'favourite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'groupBy?': type("'deleted' | 'active'"),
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
    type({
      'status?': type("'deleted' | 'active'"),
      'tags?': type('string'),
      'textSearch?': type('string'),
      'createdAfter?': type('string'),
      'createdBefore?': type('string'),
      'write?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(ApiCoreResponsesCountResponceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsId = os
  .route({ method: 'GET', path: '/groups/{id}', tags: ['Groups'], summary: 'Get a group' })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(ApiCoreDtoGroupsGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupsId = os
  .route({ method: 'POST', path: '/groups/{id}', tags: ['Groups'], summary: 'Update a group' })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'creationDate?': type('string').describe(' (A date in "YmdHis" format)'),
      'deleted?': type('boolean'),
      'isPublic?': type('boolean'),
      'name?': type('string'),
      'notes?': type('string'),
      'preferred?': type('boolean'),
      'redirectOnly?': type('boolean'),
      'tags?': type(ApiCoreDtoTagsTagSchema).array(),
      'writePermited?': type('boolean'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      timeFrame: type(
        "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
      ),
      'fromDay?': type('string'),
      'toDay?': type('string'),
      'hourly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      timeFrame: type(
        "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
      ),
      'fromDay?': type('string'),
      'toDay?': type('string'),
      'groupBy?': type("'week' | 'month'"),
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
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      timeFrame: type(
        "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
      ),
      'type?': type("'tp' | 'tl'"),
      'fromDay?': type('string'),
      'toDay?': type('string'),
      'status?': type("'deleted' | 'active'"),
      'tag?': type('string'),
      'favourite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sortBy?': type('string'),
      'sortDirection?': type("'asc' | 'desc'"),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'textSearch?': type('string'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'type?': type("'tp' | 'tl'"),
      'status?': type("'deleted' | 'active' | 'paused' | 'spam'"),
      'tags?': type('string'),
      'textSearch?': type('string'),
      'onlyFavorites?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sortBy?': type('string'),
      'sortDirection?': type("'asc' | 'desc'"),
      'createdAfter?': type('string'),
      'createdBefore?': type('string'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'creationDate?': type('string').describe(' (A date in "YmdHis" format)'),
      'encodeIp?': type('boolean'),
      'fifthConversionId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fifthConversionName?': type('string'),
      'firstConversionId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'firstConversionName?': type('string'),
      'fourthConversionId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'fourthConversionName?': type('string'),
      'groupId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'groupName?': type('string'),
      'isPublic?': type('boolean'),
      'isSecured?': type('boolean'),
      'lightTracking?': type('boolean'),
      'name?': type('string'),
      'notes?': type('string'),
      'preferred?': type('boolean'),
      'redirectOnly?': type('boolean'),
      'secondConversionId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'secondConversionName?': type('string'),
      'status?': type("'Active' | 'Paused' | 'Abuse' | 'Deleted'"),
      'tags?': type(ApiCoreDtoTagsTagSchema).array(),
      'thirdConversionId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'thirdConversionName?': type('string'),
      'title?': type('string'),
      'trackingCode?': type('string'),
      'type?': type("'TrackingLink' | 'TrackingPixel'"),
      'typeTL?': ApiCoreDtoDatapointsTrackingLinkSpecificsSchema,
      'typeTP?': ApiCoreDtoDatapointsTrackingPixelSpecificsSchema,
      'writePermited?': type('boolean'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'type?': type("'tp' | 'tl'"),
      'status?': type("'deleted' | 'active' | 'paused' | 'spam'"),
      'tags?': type('string'),
      'textSearch?': type('string'),
      'onlyFavorites?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'createdAfter?': type('string'),
      'createdBefore?': type('string'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      timeframe: type(
        "'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'custom'",
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': type('string'),
      'fromDay?': type('string'),
      'toDay?': type('string'),
      'filter?': type("'spiders' | 'uniques' | 'nonuniques' | 'conversions'"),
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
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'Text?': type('string'),
    }),
  )
  .output(ApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
