import { os } from '@orpc/server'
import * as v from 'valibot'
import { PhotoSchema } from '../components'

export const getRestMethodFlickrGroupsPoolsGetPhotos = os
  .route({
    method: 'GET',
    path: '/rest?method=flickr.groups.pools.getPhotos',
    tags: ['Public'],
    description: 'Returns a list of pool photos for a given group',
  })
  .input(
    v.object({
      api_key: v.string(),
      group_id: v.optional(v.pipe(v.string(), v.regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/))),
    }),
  )
  .output(v.partial(v.object({ photos: v.array(PhotoSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
