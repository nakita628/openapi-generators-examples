import { os } from '@orpc/server'
import { type } from 'arktype'
import { ContextPhotoSchema, StatSchema } from '../components'

export const getRestMethodFlickrGroupsPoolsGetContext = os
  .route({
    method: 'GET',
    path: '/rest?method=flickr.groups.pools.getContext',
    tags: ['Public'],
    description: 'Returns next and previous photos for a photo in a group pool',
  })
  .input(
    type({
      api_key: type('string'),
      photo_id: type('string').and(/^[0-9]+$/),
      'group_id?': type('string').and(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/),
    }),
  )
  .output(
    type({
      'count?': type({ '_content?': 'string' }),
      'nextphoto?': ContextPhotoSchema,
      'prevphoto?': ContextPhotoSchema,
      'stat?': StatSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
