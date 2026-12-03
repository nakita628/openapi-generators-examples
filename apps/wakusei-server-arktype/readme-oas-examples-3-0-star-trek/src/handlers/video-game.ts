import { os } from '@orpc/server'
import { type } from 'arktype'
import { VideoGameBaseResponseSchema, VideoGameFullResponseSchema } from '../components'

export const getVideoGame = os
  .route({
    method: 'GET',
    path: '/videoGame',
    tags: ['VideoGame'],
    description: 'Retrival of a single video game',
  })
  .input(type({ uid: type('string'), 'apiKey?': type('string') }))
  .output(VideoGameFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVideoGameSearch = os
  .route({
    method: 'GET',
    path: '/videoGame/search',
    tags: ['VideoGame'],
    description: 'Pagination over video games',
  })
  .input(
    type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': type('string'),
    }),
  )
  .output(VideoGameBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVideoGameSearch = os
  .route({
    method: 'POST',
    path: '/videoGame/search',
    tags: ['VideoGame'],
    description: 'Searching video games',
  })
  .input(
    type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': type('string'),
      'apiKey?': type('string'),
    }),
  )
  .output(VideoGameBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
