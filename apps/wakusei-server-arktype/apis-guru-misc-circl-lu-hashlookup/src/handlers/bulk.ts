import { os } from '@orpc/server'

export const postBulkMd5 = os
  .route({
    method: 'POST',
    path: '/bulk/md5',
    tags: ['default'],
    description: "Bulk search of MD5 hashes in a JSON array with the key 'hashes'.",
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBulkSha1 = os
  .route({
    method: 'POST',
    path: '/bulk/sha1',
    tags: ['default'],
    description: "Bulk search of SHA1 hashes in a JSON array with the 'hashes'.",
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
