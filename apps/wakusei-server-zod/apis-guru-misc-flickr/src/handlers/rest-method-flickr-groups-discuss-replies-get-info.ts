import { os } from '@orpc/server'
import * as z from 'zod'
import { StatSchema, TopicReplySchema } from '../components'

export const getRestMethodFlickrGroupsDiscussRepliesGetInfo = os
  .route({
    method: 'GET',
    path: '/rest?method=flickr.groups.discuss.replies.getInfo',
    tags: ['Public'],
    description: 'Get information on a group topic reply',
  })
  .input(
    z.object({
      api_key: z.string(),
      group_id: z
        .string()
        .regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)
        .exactOptional(),
      topic_id: z.string().regex(/^[0-9]+$/),
      reply_id: z.string().regex(/^[0-9]+$/),
    }),
  )
  .output(z.object({ reply: TopicReplySchema.exactOptional(), stat: StatSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
