import { os } from '@orpc/server'
import { type } from 'arktype'
import { GroupSchema, StatSchema } from '../components'

export const getRestMethodFlickrGroupsGetInfo = os
  .route({
    method: 'GET',
    path: '/rest?method=flickr.groups.getInfo',
    tags: ['Public'],
    description: 'Get information about a group',
  })
  .input(
    type({
      api_key: type('string'),
      'group_id?': type('string').and(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/),
      'group_path_alias?': type('string'),
      'lang?': type('string'),
    }),
  )
  .output(type({ 'group?': GroupSchema, 'stat?': StatSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
