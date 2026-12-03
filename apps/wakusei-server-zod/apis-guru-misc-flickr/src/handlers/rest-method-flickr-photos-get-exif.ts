import { os } from '@orpc/server'
import * as z from 'zod'
import { StatSchema } from '../components'

export const getRestMethodFlickrPhotosGetExif = os
  .route({
    method: 'GET',
    path: '/rest?method=flickr.photos.getExif',
    tags: ['Public'],
    description:
      'Retrieves a list of EXIF/TIFF/GPS tags for a given photo. The calling user must have permission to view the photo.',
  })
  .input(
    z.object({
      api_key: z.string(),
      photo_id: z.string().regex(/^[0-9]+$/),
      secret: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      photo: z
        .object({
          camera: z.string().exactOptional(),
          exif: z
            .array(
              z.object({
                label: z.string().exactOptional(),
                raw: z.object({ _content: z.string().exactOptional() }).exactOptional(),
                tag: z.string().exactOptional(),
                tagspace: z.string().exactOptional(),
                tagspaceid: z.string().exactOptional(),
              }),
            )
            .exactOptional(),
          farm: z.string().exactOptional(),
          id: z.string().exactOptional(),
          secret: z.string().exactOptional(),
          server: z.string().exactOptional(),
        })
        .exactOptional(),
      stat: StatSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
