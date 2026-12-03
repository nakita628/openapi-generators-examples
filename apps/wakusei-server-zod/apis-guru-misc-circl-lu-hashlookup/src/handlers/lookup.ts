import { os } from '@orpc/server'
import * as z from 'zod'

export const getLookupMd5Md5 = os
  .route({
    method: 'GET',
    path: '/lookup/md5/{md5}',
    tags: ['default'],
    description: 'Lookup MD5.',
    successDescription: 'Success',
  })
  .input(z.object({ md5: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLookupSha1Sha1 = os
  .route({
    method: 'GET',
    path: '/lookup/sha1/{sha1}',
    tags: ['default'],
    description: 'Lookup SHA-1.',
    successDescription: 'Success',
  })
  .input(z.object({ sha1: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLookupSha256Sha256 = os
  .route({
    method: 'GET',
    path: '/lookup/sha256/{sha256}',
    tags: ['default'],
    description: 'Lookup SHA-256.',
    successDescription: 'Success',
  })
  .input(z.object({ sha256: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
