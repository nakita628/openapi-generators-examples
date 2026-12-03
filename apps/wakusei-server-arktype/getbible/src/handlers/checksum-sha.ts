import { os } from '@orpc/server'

export const getChecksumSha = os
  .route({
    method: 'GET',
    path: '/checksum.sha',
    tags: ['checksums'],
    summary: 'Checksum of the checksums of the translations',
    description: 'The SHA-1 checksum of checksum.json.',
    successDescription: 'Checksum of the checksums of the translations',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
