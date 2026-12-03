import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ id: z.string() }))
  .output(EntraAuthProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
