import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ id: v.string() }))
  .output(OIDCAuthProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
