import { os } from '@orpc/server'

export const getSigningKeyGpg = os
  .route({
    method: 'GET',
    path: '/signing-key.gpg',
    tags: ['miscellaneous'],
    summary: 'Get default signing-key.gpg',
    successDescription: 'GPG armored public key',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
