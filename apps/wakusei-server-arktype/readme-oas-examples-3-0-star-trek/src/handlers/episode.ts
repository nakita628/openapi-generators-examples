import { os } from '@orpc/server'
import { type } from 'arktype'
import { EpisodeBaseResponseSchema, EpisodeFullResponseSchema } from '../components'

export const getEpisode = os
  .route({
    method: 'GET',
    path: '/episode',
    tags: ['Episode'],
    description: 'Retrival of a single episode',
  })
  .input(type({ uid: type('string'), 'apiKey?': type('string') }))
  .output(EpisodeFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEpisodeSearch = os
  .route({
    method: 'GET',
    path: '/episode/search',
    tags: ['Episode'],
    description: 'Pagination over episodes',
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
  .output(EpisodeBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEpisodeSearch = os
  .route({
    method: 'POST',
    path: '/episode/search',
    tags: ['Episode'],
    description: 'Searching episodes',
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
  .output(EpisodeBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
