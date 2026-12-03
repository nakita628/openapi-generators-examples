import { os } from '@orpc/server'
import { type } from 'arktype'
import { PublisherSchema, PublisherSingleSchema } from '../components'

export const getPublishers = os
  .route({
    method: 'GET',
    path: '/publishers',
    tags: ['publishers'],
    summary: 'Get a list of video game publishers.',
  })
  .input(
    type({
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
      results: type(PublisherSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublishersId = os
  .route({
    method: 'GET',
    path: '/publishers/{id}',
    tags: ['publishers'],
    summary: 'Get details of the publisher.',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(PublisherSingleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
