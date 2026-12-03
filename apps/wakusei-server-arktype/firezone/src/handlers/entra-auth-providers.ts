import { os } from '@orpc/server'
import { type } from 'arktype'
import { EntraAuthProviderListResponseSchema, EntraAuthProviderResponseSchema } from '../components'

export const getEntraAuthProviders = os
  .route({
    method: 'GET',
    path: '/entra_auth_providers',
    tags: ['Entra Auth Providers'],
    summary: 'List Entra Auth Providers',
    successDescription: 'Entra Auth Provider Response',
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
  .output(EntraAuthProviderListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntraAuthProvidersId = os
  .route({
    method: 'GET',
    path: '/entra_auth_providers/{id}',
    tags: ['Entra Auth Providers'],
    summary: 'Show Entra Auth Provider',
    successDescription: 'Entra Auth Provider Response',
  })
  .input(type({ id: type('string') }))
  .output(EntraAuthProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
