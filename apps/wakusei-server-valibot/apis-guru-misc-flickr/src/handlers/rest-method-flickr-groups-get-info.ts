import { os } from '@orpc/server'
import * as v from 'valibot'
import { GroupSchema, StatSchema } from '../components'

export const getRestMethodFlickrGroupsGetInfo = os
  .route({
    method: 'GET',
    path: '/rest?method=flickr.groups.getInfo',
    tags: ['Public'],
    description: 'Get information about a group',
  })
  .input(
    v.object({
      api_key: v.string(),
      group_id: v.optional(v.pipe(v.string(), v.regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/))),
      group_path_alias: v.optional(v.string()),
      lang: v.optional(v.string()),
    }),
  )
  .output(v.partial(v.object({ group: GroupSchema, stat: StatSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
