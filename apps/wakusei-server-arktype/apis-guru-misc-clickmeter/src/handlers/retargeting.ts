import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ApiCoreDtoRetargetingRetargetingScriptSchema,
  ApiCoreResponsesCountResponceSchema,
  ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
  ApiCoreResponsesEntityUriSystemInt64Schema,
} from '../components'

export const getRetargeting = os
  .route({
    method: 'GET',
    path: '/retargeting',
    tags: ['Retargeting'],
    summary: 'List of all the retargeting scripts associated to the user',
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
    }),
  )
  .output(ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRetargeting = os
  .route({
    method: 'POST',
    path: '/retargeting',
    tags: ['Retargeting'],
    summary: 'Creates a retargeting script',
  })
  .input(ApiCoreDtoRetargetingRetargetingScriptSchema)
  .output(ApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRetargetingCount = os
  .route({
    method: 'GET',
    path: '/retargeting/count',
    tags: ['Retargeting'],
    summary: 'Retrieve count of retargeting scripts',
  })
  .output(ApiCoreResponsesCountResponceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRetargetingId = os
  .route({
    method: 'GET',
    path: '/retargeting/{id}',
    tags: ['Retargeting'],
    summary: 'Get a retargeting script object',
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
  .output(ApiCoreDtoRetargetingRetargetingScriptSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRetargetingId = os
  .route({
    method: 'POST',
    path: '/retargeting/{id}',
    tags: ['Retargeting'],
    summary: 'Updates a retargeting script',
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
      'name?': type('string'),
      'script?': type('string'),
    }),
  )
  .output(ApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRetargetingId = os
  .route({
    method: 'DELETE',
    path: '/retargeting/{id}',
    tags: ['Retargeting'],
    summary: 'Deletes a retargeting script (and remove associations)',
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

export const getRetargetingIdDatapoints = os
  .route({
    method: 'GET',
    path: '/retargeting/{id}/datapoints',
    tags: ['Retargeting'],
    summary: 'List of all the datapoints associated to the retargeting script.',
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

export const getRetargetingIdDatapointsCount = os
  .route({
    method: 'GET',
    path: '/retargeting/{id}/datapoints/count',
    tags: ['Retargeting'],
    summary: 'Count the datapoints associated to the retargeting script.',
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
