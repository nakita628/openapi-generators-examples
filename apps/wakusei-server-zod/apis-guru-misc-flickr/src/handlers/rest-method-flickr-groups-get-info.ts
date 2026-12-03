import { os } from '@orpc/server'
import * as z from 'zod'
import { GroupSchema, StatSchema } from '../components'

export const getRestMethodFlickrGroupsGetInfo = os
  .route({
    method: 'GET',
    path: '/rest?method=flickr.groups.getInfo',
    tags: ['Public'],
    description: 'Get information about a group',
  })
  .input(
    z.object({
      api_key: z.string(),
      group_id: z
        .string()
        .regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)
        .exactOptional(),
      group_path_alias: z.string().exactOptional(),
      lang: z.string().exactOptional(),
    }),
  )
  .output(z.object({ group: GroupSchema.exactOptional(), stat: StatSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
