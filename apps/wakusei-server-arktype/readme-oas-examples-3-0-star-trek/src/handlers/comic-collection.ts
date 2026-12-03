import { os } from '@orpc/server'
import { type } from 'arktype'
import { ComicCollectionBaseResponseSchema, ComicCollectionFullResponseSchema } from '../components'

export const getComicCollection = os
  .route({
    method: 'GET',
    path: '/comicCollection',
    tags: ['ComicCollection'],
    description: 'Retrival of a single comic collection',
  })
  .input(type({ uid: type('string'), 'apiKey?': type('string') }))
  .output(ComicCollectionFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getComicCollectionSearch = os
  .route({
    method: 'GET',
    path: '/comicCollection/search',
    tags: ['ComicCollection'],
    description: 'Pagination over comic collections',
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
  .output(ComicCollectionBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postComicCollectionSearch = os
  .route({
    method: 'POST',
    path: '/comicCollection/search',
    tags: ['ComicCollection'],
    description: 'Searching comic collections',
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
  .output(ComicCollectionBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
