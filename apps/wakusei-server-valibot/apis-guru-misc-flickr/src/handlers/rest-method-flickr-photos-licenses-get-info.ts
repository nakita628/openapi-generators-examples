import { os } from '@orpc/server'
import * as v from 'valibot'
import { StatSchema } from '../components'

export const getRestMethodFlickrPhotosLicensesGetInfo = os
  .route({
    method: 'GET',
    path: '/rest?method=flickr.photos.licenses.getInfo',
    tags: ['Public'],
    description: 'Fetches a list of available photo licenses for Flickr',
  })
  .input(v.object({ api_key: v.string() }))
  .output(
    v.partial(
      v.object({
        licenses: v.partial(
          v.object({
            license: v.array(
              v.partial(
                v.object({
                  id: v.pipe(v.number(), v.integer()),
                  name: v.string(),
                  url: v.string(),
                }),
              ),
            ),
          }),
        ),
        stat: StatSchema,
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
