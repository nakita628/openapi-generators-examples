import { os } from '@orpc/server'
import { type } from 'arktype'
import { PhotoSchema } from '../components'

export const getRestMethodFlickrGroupsPoolsGetPhotos = os
  .route({
    method: 'GET',
    path: '/rest?method=flickr.groups.pools.getPhotos',
    tags: ['Public'],
    description: 'Returns a list of pool photos for a given group',
  })
  .input(
    type({
      api_key: type('string'),
      'group_id?': type('string').and(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/),
    }),
  )
  .output(type({ 'photos?': type(PhotoSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
