import { os } from '@orpc/server'

export const getOpenapiSha = os
  .route({
    method: 'GET',
    path: '/openapi.sha',
    tags: ['checksums'],
    summary: 'Checksum of this document',
    description: 'The SHA-1 checksum of openapi.json.',
    successDescription: 'Checksum of this document',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
