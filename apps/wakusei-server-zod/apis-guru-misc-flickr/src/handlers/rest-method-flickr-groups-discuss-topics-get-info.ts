import { os } from '@orpc/server'
import * as z from 'zod'
import { StatSchema, TopicSchema } from '../components'

export const getRestMethodFlickrGroupsDiscussTopicsGetInfo = os
  .route({
    method: 'GET',
    path: '/rest?method=flickr.groups.discuss.topics.getInfo',
    tags: ['Public'],
    description: 'Get information about a group discussion topic',
  })
  .input(
    z.object({
      api_key: z.string(),
      group_id: z
        .string()
        .regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)
        .exactOptional(),
      topic_id: z.string().regex(/^[0-9]+$/),
    }),
  )
  .output(z.object({ stat: StatSchema.exactOptional(), topic: TopicSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
