import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ApiCoreDtoTagsTagSchema,
  ApiCoreResponsesCountResponceSchema,
  ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
  ApiCoreResponsesEntityUriSystemInt64Schema,
  SystemObjectSchema,
} from '../components'

export const getTags = os
  .route({
    method: 'GET',
    path: '/tags',
    tags: ['Tags'],
    summary: 'List of all the groups associated to the user filtered by this tag.',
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
      'name?': type('string'),
      'datapoints?': type('string'),
      'groups?': type('string'),
      'type?': type("'tp' | 'tl' | 'dp' | 'gr'"),
    }),
  )
  .output(ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTags = os
  .route({ method: 'POST', path: '/tags', tags: ['Tags'], summary: 'Create a tag' })
  .input(ApiCoreDtoTagsTagSchema)
  .output(ApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTagsCount = os
  .route({
    method: 'GET',
    path: '/tags/count',
    tags: ['Tags'],
    summary: 'List of all the groups associated to the user filtered by this tag.',
  })
  .input(
    type({
      'name?': type('string'),
      'datapoints?': type('string'),
      'groups?': type('string'),
      'type?': type("'tp' | 'tl' | 'dp' | 'gr'"),
    }),
  )
  .output(SystemObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTagsTagId = os
  .route({ method: 'GET', path: '/tags/{tagId}', tags: ['Tags'], summary: 'Retrieve a tag' })
  .input(
    type({
      tagId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(ApiCoreDtoTagsTagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTagsTagId = os
  .route({ method: 'DELETE', path: '/tags/{tagId}', tags: ['Tags'], summary: 'Delete a tag' })
  .input(
    type({
      tagId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(SystemObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTagsTagIdDatapoints = os
  .route({
    method: 'GET',
    path: '/tags/{tagId}/datapoints',
    tags: ['Tags'],
    summary: 'List of all the datapoints associated to the user filtered by this tag',
  })
  .input(
    type({
      tagId: type('string')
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
      'textSearch?': type('string'),
      'createdAfter?': type('string'),
      'createdBefore?': type('string'),
    }),
  )
  .output(ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTagsTagIdDatapoints = os
  .route({
    method: 'DELETE',
    path: '/tags/{tagId}/datapoints',
    tags: ['Tags'],
    summary: 'Delete the association of this tag with all datapoints',
  })
  .input(
    type({
      tagId: type('string')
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

export const getTagsTagIdDatapointsCount = os
  .route({
    method: 'GET',
    path: '/tags/{tagId}/datapoints/count',
    tags: ['Tags'],
    summary: 'Count the datapoints associated to the user filtered by this tag',
  })
  .input(
    type({
      tagId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'type?': type("'tp' | 'tl'"),
      'status?': type("'deleted' | 'active' | 'paused' | 'spam'"),
      'textSearch?': type('string'),
      'createdAfter?': type('string'),
      'createdBefore?': type('string'),
    }),
  )
  .output(ApiCoreResponsesCountResponceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTagsTagIdDatapointsPatch = os
  .route({
    method: 'PUT',
    path: '/tags/{tagId}/datapoints/patch',
    tags: ['Tags'],
    summary: 'Associate/Deassociate a tag with a datapoint',
  })
  .input(
    type({
      tagId: type('string')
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
    }),
  )
  .output(ApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTagsTagIdGroups = os
  .route({
    method: 'GET',
    path: '/tags/{tagId}/groups',
    tags: ['Tags'],
    summary: 'List of all the groups associated to the user filtered by this tag.',
  })
  .input(
    type({
      tagId: type('string')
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
      'status?': type("'deleted' | 'active'"),
      'textSearch?': type('string'),
      'createdAfter?': type('string'),
      'createdBefore?': type('string'),
    }),
  )
  .output(ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTagsTagIdGroups = os
  .route({
    method: 'DELETE',
    path: '/tags/{tagId}/groups',
    tags: ['Tags'],
    summary: 'Delete the association of this tag with all groups',
  })
  .input(
    type({
      tagId: type('string')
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

export const getTagsTagIdGroupsCount = os
  .route({
    method: 'GET',
    path: '/tags/{tagId}/groups/count',
    tags: ['Tags'],
    summary: 'Count the groups associated to the user filtered by this tag',
  })
  .input(
    type({
      tagId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'status?': type("'deleted' | 'active'"),
      'textSearch?': type('string'),
      'createdAfter?': type('string'),
      'createdBefore?': type('string'),
    }),
  )
  .output(ApiCoreResponsesCountResponceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTagsTagIdGroupsPatch = os
  .route({
    method: 'PUT',
    path: '/tags/{tagId}/groups/patch',
    tags: ['Tags'],
    summary: 'Associate/Deassociate a tag with a group',
  })
  .input(
    type({
      tagId: type('string')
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
    }),
  )
  .output(ApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTagsTagIdName = os
  .route({
    method: 'PUT',
    path: '/tags/{tagId}/name',
    tags: ['Tags'],
    summary: 'Fast patch a tag name',
  })
  .input(
    type({
      tagId: type('string')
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
