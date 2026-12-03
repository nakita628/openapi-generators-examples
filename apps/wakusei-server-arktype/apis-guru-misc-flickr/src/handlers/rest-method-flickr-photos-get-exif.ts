import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      api_key: type('string'),
      photo_id: type('string').and(/^[0-9]+$/),
      'secret?': type('string'),
    }),
  )
  .output(
    type({
      'photo?': type({
        'camera?': 'string',
        'exif?': type(
          type({
            'label?': 'string',
            'raw?': type({ '_content?': 'string' }),
            'tag?': 'string',
            'tagspace?': 'string',
            'tagspaceid?': 'string',
          }),
        ).array(),
        'farm?': 'string',
        'id?': 'string',
        'secret?': 'string',
        'server?': 'string',
      }),
      'stat?': StatSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
