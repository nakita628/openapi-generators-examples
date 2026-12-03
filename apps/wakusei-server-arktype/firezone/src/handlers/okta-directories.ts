import { os } from '@orpc/server'
import { type } from 'arktype'
import { OktaDirectoryListResponseSchema, OktaDirectoryResponseSchema } from '../components'

export const getOktaDirectoriesId = os
  .route({
    method: 'GET',
    path: '/okta_directories/{id}',
    tags: ['Okta Directories'],
    summary: 'Show Okta Directory',
    successDescription: 'Okta Directory Response',
  })
  .input(type({ id: type('string') }))
  .output(OktaDirectoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOktaDirectories = os
  .route({
    method: 'GET',
    path: '/okta_directories',
    tags: ['Okta Directories'],
    summary: 'List Okta Directories',
    successDescription: 'Okta Directory Response',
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
  .output(OktaDirectoryListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
