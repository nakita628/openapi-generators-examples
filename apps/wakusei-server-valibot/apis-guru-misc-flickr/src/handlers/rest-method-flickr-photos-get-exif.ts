import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      api_key: v.string(),
      photo_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      secret: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        photo: v.partial(
          v.object({
            camera: v.string(),
            exif: v.array(
              v.partial(
                v.object({
                  label: v.string(),
                  raw: v.partial(v.object({ _content: v.string() })),
                  tag: v.string(),
                  tagspace: v.string(),
                  tagspaceid: v.string(),
                }),
              ),
            ),
            farm: v.string(),
            id: v.string(),
            secret: v.string(),
            server: v.string(),
          }),
        ),
        stat: StatSchema,
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
