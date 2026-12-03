import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  GoogleAuthProviderListResponseSchema,
  GoogleAuthProviderResponseSchema,
} from '../components'

export const getGoogleAuthProviders = os
  .route({
    method: 'GET',
    path: '/google_auth_providers',
    tags: ['Google Auth Providers'],
    summary: 'List Google Auth Providers',
    successDescription: 'Google Auth Provider Response',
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
  .output(GoogleAuthProviderListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGoogleAuthProvidersId = os
  .route({
    method: 'GET',
    path: '/google_auth_providers/{id}',
    tags: ['Google Auth Providers'],
    summary: 'Show Google Auth Provider',
    successDescription: 'Google Auth Provider Response',
  })
  .input(type({ id: type('string') }))
  .output(GoogleAuthProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
