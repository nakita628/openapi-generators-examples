import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ id: v.string() }))
  .output(EntraAuthProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
