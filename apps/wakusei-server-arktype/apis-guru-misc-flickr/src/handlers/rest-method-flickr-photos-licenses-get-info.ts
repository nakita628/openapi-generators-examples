import { os } from '@orpc/server'
import { type } from 'arktype'
import { StatSchema } from '../components'

export const getRestMethodFlickrPhotosLicensesGetInfo = os
  .route({
    method: 'GET',
    path: '/rest?method=flickr.photos.licenses.getInfo',
    tags: ['Public'],
    description: 'Fetches a list of available photo licenses for Flickr',
  })
  .input(type({ api_key: type('string') }))
  .output(
    type({
      'licenses?': type({
        'license?': type(
          type({ 'id?': 'number.integer', 'name?': 'string', 'url?': 'string' }),
        ).array(),
      }),
      'stat?': StatSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
