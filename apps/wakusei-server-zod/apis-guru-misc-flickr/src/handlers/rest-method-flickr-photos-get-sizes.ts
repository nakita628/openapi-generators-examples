import { os } from '@orpc/server'
import * as z from 'zod'
import { SizeSchema, StatSchema } from '../components'

export const getRestMethodFlickrPhotosGetSizes = os
  .route({
    method: 'GET',
    path: '/rest?method=flickr.photos.getSizes',
    tags: ['Public'],
    description: 'Returns photo sizes',
    successDescription: 'Photo sizes',
  })
  .input(z.object({ api_key: z.string(), photo_id: z.string().regex(/^[0-9]+$/) }))
  .output(
    z.object({
      sizes: z
        .object({
          canblog: z.number().exactOptional(),
          candownload: z.number().exactOptional(),
          canprint: z.number().exactOptional(),
          sizes: z.array(SizeSchema).exactOptional(),
        })
        .exactOptional(),
      stat: StatSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
