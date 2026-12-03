import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ id: v.string() }))
  .output(GoogleAuthProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
