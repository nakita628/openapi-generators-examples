import { os } from '@orpc/server'
import { type } from 'arktype'
import { StoreSchema, StoreSingleSchema } from '../components'

export const getStores = os
  .route({
    method: 'GET',
    path: '/stores',
    tags: ['stores'],
    summary: 'Get a list of video game storefronts.',
  })
  .input(
    type({
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(StoreSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStoresId = os
  .route({
    method: 'GET',
    path: '/stores/{id}',
    tags: ['stores'],
    summary: 'Get details of the store.',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(StoreSingleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
