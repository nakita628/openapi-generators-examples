import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      timeFrame: type(
        "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
      ),
      'type?': type("'tp' | 'tl'"),
      'fromDay?': type('string'),
      'toDay?': type('string'),
      'hourly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'status?': type("'deleted' | 'active' | 'paused' | 'spam'"),
      'tag?': type('string'),
      'favourite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      type: type("'tp' | 'tl'"),
      timeFrame: type(
        "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
      ),
      'fromDay?': type('string'),
      'toDay?': type('string'),
      'status?': type("'deleted' | 'active' | 'paused' | 'spam'"),
      'tag?': type('string'),
      'favourite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'groupBy?': type("'week' | 'month'"),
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
    type({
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

export const getDatapointsId = os
  .route({
    method: 'GET',
    path: '/datapoints/{id}',
    tags: ['DataPoints'],
    summary: 'Get a datapoint',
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

export const deleteDatapointsId = os
  .route({
    method: 'DELETE',
    path: '/datapoints/{id}',
    tags: ['DataPoints'],
    summary: 'Delete a datapoint',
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

export const getDatapointsIdAggregated = os
  .route({
    method: 'GET',
    path: '/datapoints/{id}/aggregated',
    tags: ['DataPoints'],
    summary: 'Retrieve statistics about this datapoint for a timeframe',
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

export const getDatapointsIdAggregatedList = os
  .route({
    method: 'GET',
    path: '/datapoints/{id}/aggregated/list',
    tags: ['DataPoints'],
    summary:
      'Retrieve statistics about this datapoint for a timeframe grouped by some temporal entity (day/week/month)',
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

export const putDatapointsIdFavourite = os
  .route({
    method: 'PUT',
    path: '/datapoints/{id}/favourite',
    tags: ['DataPoints'],
    summary: 'Fast switch the "favourite" field of a datapoint',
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

export const getDatapointsIdHits = os
  .route({
    method: 'GET',
    path: '/datapoints/{id}/hits',
    tags: ['DataPoints'],
    summary: 'Retrieve the list of events related to this datapoint.',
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

export const putDatapointsIdNotes = os
  .route({
    method: 'PUT',
    path: '/datapoints/{id}/notes',
    tags: ['DataPoints'],
    summary: 'Fast patch the "notes" field of a datapoint',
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
