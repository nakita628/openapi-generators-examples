import { os } from '@orpc/server'
import * as z from 'zod'

export const getCredentialsGoogleSheetsConsentUrl = os
  .route({ method: 'GET', path: '/credentials/google-sheets/consent-url' })
  .input(
    z.object({
      redirectUrl: z
        .preprocess((val) => (val === '' ? undefined : val), z.string())
        .exactOptional(),
      workspaceId: z.preprocess((val) => (val === '' ? undefined : val), z.string()),
      typebotId: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      blockId: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCredentialsGoogleSheetsCallback = os
  .route({ method: 'GET', path: '/credentials/google-sheets/callback' })
  .input(
    z.object({
      code: z.preprocess((val) => (val === '' ? undefined : val), z.string()),
      state: z.preprocess((val) => (val === '' ? undefined : val), z.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
