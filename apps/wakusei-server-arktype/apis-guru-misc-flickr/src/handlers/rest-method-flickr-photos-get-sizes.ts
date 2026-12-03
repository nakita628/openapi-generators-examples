import { os } from '@orpc/server'
import { type } from 'arktype'
import { SizeSchema, StatSchema } from '../components'

export const getRestMethodFlickrPhotosGetSizes = os
  .route({
    method: 'GET',
    path: '/rest?method=flickr.photos.getSizes',
    tags: ['Public'],
    description: 'Returns photo sizes',
    successDescription: 'Photo sizes',
  })
  .input(type({ api_key: type('string'), photo_id: type('string').and(/^[0-9]+$/) }))
  .output(
    type({
      'sizes?': type({
        'canblog?': 'number',
        'candownload?': 'number',
        'canprint?': 'number',
        'sizes?': type(SizeSchema).array(),
      }),
      'stat?': StatSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
