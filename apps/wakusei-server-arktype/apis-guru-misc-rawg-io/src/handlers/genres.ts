import { os } from '@orpc/server'
import { type } from 'arktype'
import { GenreSchema, GenreSingleSchema } from '../components'

export const getGenres = os
  .route({
    method: 'GET',
    path: '/genres',
    tags: ['genres'],
    summary: 'Get a list of video game genres.',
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
      results: type(GenreSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGenresId = os
  .route({
    method: 'GET',
    path: '/genres/{id}',
    tags: ['genres'],
    summary: 'Get details of the genre.',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(GenreSingleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
