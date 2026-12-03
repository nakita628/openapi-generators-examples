import { os } from '@orpc/server'
import { type } from 'arktype'
import { OIDCAuthProviderListResponseSchema, OIDCAuthProviderResponseSchema } from '../components'

export const getOidcAuthProviders = os
  .route({
    method: 'GET',
    path: '/oidc_auth_providers',
    tags: ['OIDC Auth Providers'],
    summary: 'List OIDC Auth Providers',
    successDescription: 'OIDC Auth Provider Response',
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
  .output(OIDCAuthProviderListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOidcAuthProvidersId = os
  .route({
    method: 'GET',
    path: '/oidc_auth_providers/{id}',
    tags: ['OIDC Auth Providers'],
    summary: 'Show OIDC Auth Provider',
    successDescription: 'OIDC Auth Provider Response',
  })
  .input(type({ id: type('string') }))
  .output(OIDCAuthProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
