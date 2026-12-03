import { os } from '@orpc/server'
import { type } from 'arktype'

export const getCredentialsGoogleSheetsConsentUrl = os
  .route({ method: 'GET', path: '/credentials/google-sheets/consent-url' })
  .input(
    type({
      'redirectUrl?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      workspaceId: type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'typebotId?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'blockId?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCredentialsGoogleSheetsCallback = os
  .route({ method: 'GET', path: '/credentials/google-sheets/callback' })
  .input(
    type({
      code: type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      state: type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
