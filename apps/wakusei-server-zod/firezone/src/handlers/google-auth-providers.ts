import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ id: z.string() }))
  .output(GoogleAuthProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
