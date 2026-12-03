import { os } from '@orpc/server'
import { type } from 'arktype'
import { AssociationSchema, PageOfVariantSetsSchema, VariantSetSchema } from '../components'

export const getVariationSet = os
  .route({
    method: 'GET',
    path: '/variation/set/',
    tags: ['variation/set'],
    summary: 'Returns list of variant sets',
    successDescription: 'Success',
  })
  .input(
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('2 | 10 | 20 | 30 | 40 | 50'),
    }),
  )
  .output(PageOfVariantSetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVariationSet = os
  .route({
    method: 'POST',
    path: '/variation/set/',
    tags: ['variation/set'],
    summary: 'Creates a new variant set',
    successDescription: 'Success',
  })
  .input(VariantSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVariationSetAnalyzeId = os
  .route({
    method: 'GET',
    path: '/variation/set/analyze/{id}',
    tags: ['variation/set'],
    summary: 'Returns list of matches',
    successDescription: 'Success',
  })
  .input(type({ id: type('string') }))
  .output(type(AssociationSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVariationSetArchiveYearMonthDay = os
  .route({
    method: 'GET',
    path: '/variation/set/archive/{year}/{month}/{day}',
    tags: ['variation/set'],
    summary: 'Returns list of variant sets from a specified time period',
    successDescription: 'Success',
  })
  .input(
    type({
      year: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      month: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      day: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('2 | 10 | 20 | 30 | 40 | 50'),
    }),
  )
  .output(PageOfVariantSetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVariationSetId = os
  .route({
    method: 'GET',
    path: '/variation/set/{id}',
    tags: ['variation/set'],
    summary: 'Returns a variant set',
    successDescription: 'Success',
  })
  .input(type({ id: type('string') }))
  .output(VariantSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVariationSetId = os
  .route({
    method: 'PUT',
    path: '/variation/set/{id}',
    tags: ['variation/set'],
    summary: 'Updates a variant set',
    successStatus: 204,
    successDescription: 'VariantSet successfully updated.',
  })
  .input(
    type({
      id: type('string'),
      body: type('string').describe('Article content'),
      'category?': type('string'),
      'category_id?': type('number.integer'),
      'pub_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      title: type('string').describe('Article title'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVariationSetId = os
  .route({
    method: 'DELETE',
    path: '/variation/set/{id}',
    tags: ['variation/set'],
    summary: 'Deletes variant set',
    successStatus: 204,
    successDescription: 'VariantSet successfully deleted.',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
