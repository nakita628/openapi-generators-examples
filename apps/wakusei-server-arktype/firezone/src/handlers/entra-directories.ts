import { os } from '@orpc/server'
import { type } from 'arktype'
import { EntraDirectoryListResponseSchema, EntraDirectoryResponseSchema } from '../components'

export const getEntraDirectories = os
  .route({
    method: 'GET',
    path: '/entra_directories',
    tags: ['Entra Directories'],
    summary: 'List Entra Directories',
    successDescription: 'Entra Directory Response',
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
  .output(EntraDirectoryListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntraDirectoriesId = os
  .route({
    method: 'GET',
    path: '/entra_directories/{id}',
    tags: ['Entra Directories'],
    summary: 'Show Entra Directory',
    successDescription: 'Entra Directory Response',
  })
  .input(type({ id: type('string') }))
  .output(EntraDirectoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
