import { os } from '@orpc/server'
import * as z from 'zod'
import { PhotoSchema, StatSchema } from '../components'

export const getRestMethodFlickrPhotosGetInfo = os
  .route({
    method: 'GET',
    path: '/rest?method=flickr.photos.getInfo',
    tags: ['Public'],
    description: 'Returns a photo',
    successDescription: 'a photo',
  })
  .input(z.object({ api_key: z.string(), photo_id: z.string().regex(/^[0-9]+$/) }))
  .output(z.object({ photo: PhotoSchema.exactOptional(), stat: StatSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
