import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ id: z.string() }))
  .output(OktaAuthProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
