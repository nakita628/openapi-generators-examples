import { os } from '@orpc/server'

export const getSigningKeyPub = os
  .route({
    method: 'GET',
    path: '/signing-key.pub',
    tags: ['miscellaneous'],
    summary: 'Get default signing-key.pub',
    successDescription: 'ssh public key',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
