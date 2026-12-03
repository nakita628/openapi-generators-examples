import { os } from '@orpc/server'

export const getTranslationsSha = os
  .route({
    method: 'GET',
    path: '/translations.sha',
    tags: ['checksums'],
    summary: 'Checksum of the index of the translations',
    description: 'The SHA-1 checksum of translations.json.',
    successDescription: 'Checksum of the index of the translations',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
