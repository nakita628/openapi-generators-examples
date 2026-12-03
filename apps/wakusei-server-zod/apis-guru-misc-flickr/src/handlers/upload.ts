import { os } from '@orpc/server'
import * as z from 'zod'

export const postUpload = os
  .route({
    method: 'POST',
    path: '/upload',
    tags: ['Public'],
    description: 'Uploads a new photo to Flickr',
  })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
