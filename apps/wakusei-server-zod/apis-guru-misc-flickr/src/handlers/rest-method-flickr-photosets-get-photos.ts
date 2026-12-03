import { os } from '@orpc/server'
import * as z from 'zod'
import { PhotoSchema } from '../components'

export const getRestMethodFlickrPhotosetsGetPhotos = os
  .route({
    method: 'GET',
    path: '/rest?method=flickr.photosets.getPhotos',
    tags: ['Public'],
    description: 'Returns a list of photos in an album.',
  })
  .input(z.object({ api_key: z.string(), photoset_id: z.string().regex(/^[0-9]+$/) }))
  .output(z.object({ photoset: z.array(PhotoSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
