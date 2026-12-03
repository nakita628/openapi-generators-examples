import { os } from '@orpc/server'

export const getChecksumTxt = os
  .route({
    method: 'GET',
    path: '/checksum.txt',
    tags: ['checksums'],
    summary: 'Checksums of the translations as text',
    description:
      'The SHA-1 checksum of every translation file, one per line, with the columns: #, filename, sha.',
    successDescription: 'Checksums of the translations as text',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
