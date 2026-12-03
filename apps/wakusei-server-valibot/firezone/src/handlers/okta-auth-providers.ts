import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      page_cursor: v.optional(v.string()),
      name: v.optional(v.string()),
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
  .input(v.object({ id: v.string() }))
  .output(OktaAuthProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
