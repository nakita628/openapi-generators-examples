import { os } from '@orpc/server'
import { type } from 'arktype'
import { StatSchema, TopicReplySchema } from '../components'

export const getRestMethodFlickrGroupsDiscussRepliesGetInfo = os
  .route({
    method: 'GET',
    path: '/rest?method=flickr.groups.discuss.replies.getInfo',
    tags: ['Public'],
    description: 'Get information on a group topic reply',
  })
  .input(
    type({
      api_key: type('string'),
      'group_id?': type('string').and(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/),
      topic_id: type('string').and(/^[0-9]+$/),
      reply_id: type('string').and(/^[0-9]+$/),
    }),
  )
  .output(type({ 'reply?': TopicReplySchema, 'stat?': StatSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
