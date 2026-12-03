import { os } from '@orpc/server'
import * as v from 'valibot'
import { StatSchema, TopicSchema } from '../components'

export const getRestMethodFlickrGroupsDiscussTopicsGetInfo = os
  .route({
    method: 'GET',
    path: '/rest?method=flickr.groups.discuss.topics.getInfo',
    tags: ['Public'],
    description: 'Get information about a group discussion topic',
  })
  .input(
    v.object({
      api_key: v.string(),
      group_id: v.optional(v.pipe(v.string(), v.regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/))),
      topic_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
    }),
  )
  .output(v.partial(v.object({ stat: StatSchema, topic: TopicSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
