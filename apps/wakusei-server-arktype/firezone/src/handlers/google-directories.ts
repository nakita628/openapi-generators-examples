import { os } from '@orpc/server'
import { type } from 'arktype'
import { GoogleDirectoryListResponseSchema, GoogleDirectoryResponseSchema } from '../components'

export const getGoogleDirectories = os
  .route({
    method: 'GET',
    path: '/google_directories',
    tags: ['Google Directories'],
    summary: 'List Google Directories',
    successDescription: 'Google Directory Response',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_cursor?': type('string'),
      'name?': type('string'),
    }),
  )
  .output(GoogleDirectoryListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGoogleDirectoriesId = os
  .route({
    method: 'GET',
    path: '/google_directories/{id}',
    tags: ['Google Directories'],
    summary: 'Show Google Directory',
    successDescription: 'Google Directory Response',
  })
  .input(type({ id: type('string') }))
  .output(GoogleDirectoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
