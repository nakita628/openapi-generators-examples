import { os } from '@orpc/server'
import * as v from 'valibot'

export const postUpload = os
  .route({
    method: 'POST',
    path: '/upload',
    tags: ['Public'],
    description: 'Uploads a new photo to Flickr',
  })
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
