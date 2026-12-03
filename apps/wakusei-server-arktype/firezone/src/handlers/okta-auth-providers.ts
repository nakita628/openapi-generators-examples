import { os } from '@orpc/server'
import { type } from 'arktype'
import { OktaAuthProviderListResponseSchema, OktaAuthProviderResponseSchema } from '../components'

export const getOktaAuthProviders = os
  .route({
    method: 'GET',
    path: '/okta_auth_providers',
    tags: ['Okta Auth Providers'],
    summary: 'List Okta Auth Providers',
    successDescription: 'Okta Auth Provider Response',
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
  .output(OktaAuthProviderListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOktaAuthProvidersId = os
  .route({
    method: 'GET',
    path: '/okta_auth_providers/{id}',
    tags: ['Okta Auth Providers'],
    summary: 'Show Okta Auth Provider',
    successDescription: 'Okta Auth Provider Response',
  })
  .input(type({ id: type('string') }))
  .output(OktaAuthProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
