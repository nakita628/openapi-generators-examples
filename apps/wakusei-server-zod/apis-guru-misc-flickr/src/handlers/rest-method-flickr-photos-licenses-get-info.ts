import { os } from '@orpc/server'
import * as z from 'zod'
import { StatSchema } from '../components'

export const getRestMethodFlickrPhotosLicensesGetInfo = os
  .route({
    method: 'GET',
    path: '/rest?method=flickr.photos.licenses.getInfo',
    tags: ['Public'],
    description: 'Fetches a list of available photo licenses for Flickr',
  })
  .input(z.object({ api_key: z.string() }))
  .output(
    z.object({
      licenses: z
        .object({
          license: z
            .array(
              z.object({
                id: z.int().exactOptional(),
                name: z.string().exactOptional(),
                url: z.string().exactOptional(),
              }),
            )
            .exactOptional(),
        })
        .exactOptional(),
      stat: StatSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
