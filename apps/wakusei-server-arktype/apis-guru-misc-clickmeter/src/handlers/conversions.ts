import { os } from '@orpc/server'
import { type } from 'arktype'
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
      'textSearch?': type('string'),
      'createdAfter?': type('string'),
      'createdBefore?': type('string'),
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
    type({
      timeFrame: type(
        "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
      ),
      'fromDay?': type('string'),
      'toDay?': type('string'),
      'status?': type("'deleted' | 'active'"),
      'groupBy?': type("'week' | 'month'"),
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
    type({
      'status?': type("'deleted' | 'active'"),
      'textSearch?': type('string'),
      'createdAfter?': type('string'),
      'createdBefore?': type('string'),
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
    type({
      conversionId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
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
    type({
      conversionId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'code?': type('string'),
      'creationDate?': type('string').describe(' (A date in "YmdHis" format)'),
      'deleted?': type('boolean'),
      'description?': type('string'),
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'name?': type('string'),
      'protocol?': type("'Http' | 'Https'"),
      'value?': type('number'),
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
    type({
      conversionId: type('string')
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

export const getConversionsConversionIdAggregated = os
  .route({
    method: 'GET',
    path: '/conversions/{conversionId}/aggregated',
    tags: ['Conversions'],
    summary: 'Retrieve statistics about this conversion for a timeframe',
  })
  .input(
    type({
      conversionId: type('string')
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
      'tag?': type('string'),
      'favourite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hourly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      conversionId: type('string')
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

export const getConversionsConversionIdDatapoints = os
  .route({
    method: 'GET',
    path: '/conversions/{conversionId}/datapoints',
    tags: ['Conversions'],
    summary: 'Retrieve a list of datapoints connected to this conversion',
  })
  .input(
    type({
      conversionId: type('string')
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
      'createdAfter?': type('string'),
      'createdBefore?': type('string'),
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
    type({
      conversionId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'PatchRequests?': type(ApiCoreRequestsPatchBodySchema).array(),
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
    type({
      conversionId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'type?': type('string'),
      'status?': type('string'),
      'tags?': type('string'),
      'textSearch?': type('string'),
      'createdAfter?': type('string'),
      'createdBefore?': type('string'),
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
    type({
      conversionId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'Action?': type('string'),
      'Id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'ReplaceId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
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
    type({
      conversionId: type('string')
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

export const putConversionsConversionIdNotes = os
  .route({
    method: 'PUT',
    path: '/conversions/{conversionId}/notes',
    tags: ['Conversions'],
    summary: 'Fast patch the "notes" field of a conversion',
  })
  .input(
    type({
      conversionId: type('string')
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
