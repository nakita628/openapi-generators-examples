import { os } from '@orpc/server'
import { type } from 'arktype'

export const getLookupMd5Md5 = os
  .route({
    method: 'GET',
    path: '/lookup/md5/{md5}',
    tags: ['default'],
    description: 'Lookup MD5.',
    successDescription: 'Success',
  })
  .input(type({ md5: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLookupSha1Sha1 = os
  .route({
    method: 'GET',
    path: '/lookup/sha1/{sha1}',
    tags: ['default'],
    description: 'Lookup SHA-1.',
    successDescription: 'Success',
  })
  .input(type({ sha1: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLookupSha256Sha256 = os
  .route({
    method: 'GET',
    path: '/lookup/sha256/{sha256}',
    tags: ['default'],
    description: 'Lookup SHA-256.',
    successDescription: 'Success',
  })
  .input(type({ sha256: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
