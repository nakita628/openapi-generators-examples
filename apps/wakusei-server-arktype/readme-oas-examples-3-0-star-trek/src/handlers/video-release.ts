import { os } from '@orpc/server'
import { type } from 'arktype'
import { VideoReleaseBaseResponseSchema, VideoReleaseFullResponseSchema } from '../components'

export const getVideoRelease = os
  .route({
    method: 'GET',
    path: '/videoRelease',
    tags: ['VideoRelease'],
    description: 'Retrival of a single video release',
  })
  .input(type({ uid: type('string'), 'apiKey?': type('string') }))
  .output(VideoReleaseFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVideoReleaseSearch = os
  .route({
    method: 'GET',
    path: '/videoRelease/search',
    tags: ['VideoRelease'],
    description: 'Pagination over video releases',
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
  .output(VideoReleaseBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVideoReleaseSearch = os
  .route({
    method: 'POST',
    path: '/videoRelease/search',
    tags: ['VideoRelease'],
    description: 'Searching video releases',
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
  .output(VideoReleaseBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
