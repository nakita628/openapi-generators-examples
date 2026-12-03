import { os } from '@orpc/server'
import { type } from 'arktype'
import { ComicStripBaseResponseSchema, ComicStripFullResponseSchema } from '../components'

export const getComicStrip = os
  .route({
    method: 'GET',
    path: '/comicStrip',
    tags: ['ComicStrip'],
    description: 'Retrival of a single comic strip',
  })
  .input(type({ uid: type('string'), 'apiKey?': type('string') }))
  .output(ComicStripFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getComicStripSearch = os
  .route({
    method: 'GET',
    path: '/comicStrip/search',
    tags: ['ComicStrip'],
    description: 'Pagination over comic strips',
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
  .output(ComicStripBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postComicStripSearch = os
  .route({
    method: 'POST',
    path: '/comicStrip/search',
    tags: ['ComicStrip'],
    description: 'Searching comic strips',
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
  .output(ComicStripBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
