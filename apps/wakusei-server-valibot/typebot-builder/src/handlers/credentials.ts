import { os } from '@orpc/server'
import * as v from 'valibot'

export const getCredentialsGoogleSheetsConsentUrl = os
  .route({ method: 'GET', path: '/credentials/google-sheets/consent-url' })
  .input(
    v.object({
      redirectUrl: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      workspaceId: v.pipe(
        v.unknown(),
        v.transform((input) => (input === '' ? undefined : input)),
        v.string(),
      ),
      typebotId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      blockId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCredentialsGoogleSheetsCallback = os
  .route({ method: 'GET', path: '/credentials/google-sheets/callback' })
  .input(
    v.object({
      code: v.pipe(
        v.unknown(),
        v.transform((input) => (input === '' ? undefined : input)),
        v.string(),
      ),
      state: v.pipe(
        v.unknown(),
        v.transform((input) => (input === '' ? undefined : input)),
        v.string(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
