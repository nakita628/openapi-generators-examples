import { os } from '@orpc/server'
import { ChecksumIndexSchema } from '../components'

export const getChecksumJson = os
  .route({
    method: 'GET',
    path: '/checksum.json',
    tags: ['checksums'],
    summary: 'Checksums of the translations',
    description: 'The SHA-1 checksum of every translation file, keyed by abbreviation.',
    successDescription: 'Checksums of the translations',
  })
  .output(ChecksumIndexSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
