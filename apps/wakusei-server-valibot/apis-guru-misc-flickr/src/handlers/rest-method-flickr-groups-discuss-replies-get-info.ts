import { os } from '@orpc/server'
import * as v from 'valibot'
import { StatSchema, TopicReplySchema } from '../components'

export const getRestMethodFlickrGroupsDiscussRepliesGetInfo = os
  .route({
    method: 'GET',
    path: '/rest?method=flickr.groups.discuss.replies.getInfo',
    tags: ['Public'],
    description: 'Get information on a group topic reply',
  })
  .input(
    v.object({
      api_key: v.string(),
      group_id: v.optional(v.pipe(v.string(), v.regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/))),
      topic_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      reply_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
    }),
  )
  .output(v.partial(v.object({ reply: TopicReplySchema, stat: StatSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
