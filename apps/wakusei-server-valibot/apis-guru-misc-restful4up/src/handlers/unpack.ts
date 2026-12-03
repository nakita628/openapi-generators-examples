import { os } from '@orpc/server'

export const postUnpack = os
  .route({
    method: 'POST',
    path: '/unpack',
    description: 'try to unpack the given file',
    successDescription: 'Ok',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
