import { os } from '@orpc/server'
import * as z from 'zod'
import { PhotoSchema } from '../components'

export const getRestMethodFlickrGroupsPoolsGetPhotos = os
  .route({
    method: 'GET',
    path: '/rest?method=flickr.groups.pools.getPhotos',
    tags: ['Public'],
    description: 'Returns a list of pool photos for a given group',
  })
  .input(
    z.object({
      api_key: z.string(),
      group_id: z
        .string()
        .regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)
        .exactOptional(),
    }),
  )
  .output(z.object({ photos: z.array(PhotoSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
