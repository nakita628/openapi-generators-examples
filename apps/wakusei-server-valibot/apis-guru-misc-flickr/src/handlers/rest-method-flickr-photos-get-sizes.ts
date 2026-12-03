import { os } from '@orpc/server'
import * as v from 'valibot'
import { SizeSchema, StatSchema } from '../components'

export const getRestMethodFlickrPhotosGetSizes = os
  .route({
    method: 'GET',
    path: '/rest?method=flickr.photos.getSizes',
    tags: ['Public'],
    description: 'Returns photo sizes',
    successDescription: 'Photo sizes',
  })
  .input(v.object({ api_key: v.string(), photo_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)) }))
  .output(
    v.partial(
      v.object({
        sizes: v.partial(
          v.object({
            canblog: v.number(),
            candownload: v.number(),
            canprint: v.number(),
            sizes: v.array(SizeSchema),
          }),
        ),
        stat: StatSchema,
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
