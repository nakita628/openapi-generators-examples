import { os } from '@orpc/server'
import { type } from 'arktype'

export const postUpload = os
  .route({
    method: 'POST',
    path: '/upload',
    tags: ['Public'],
    description: 'Uploads a new photo to Flickr',
  })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
