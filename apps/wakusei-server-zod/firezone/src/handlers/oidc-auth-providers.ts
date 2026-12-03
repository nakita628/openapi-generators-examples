import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      page_cursor: z.string().exactOptional(),
      name: z.string().exactOptional(),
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
  .input(z.object({ id: z.string() }))
  .output(OIDCAuthProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
