import { os } from '@orpc/server'
import { type } from 'arktype'
import { StatSchema, TopicSchema } from '../components'

export const getRestMethodFlickrGroupsDiscussTopicsGetInfo = os
  .route({
    method: 'GET',
    path: '/rest?method=flickr.groups.discuss.topics.getInfo',
    tags: ['Public'],
    description: 'Get information about a group discussion topic',
  })
  .input(
    type({
      api_key: type('string'),
      'group_id?': type('string').and(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/),
      topic_id: type('string').and(/^[0-9]+$/),
    }),
  )
  .output(type({ 'stat?': StatSchema, 'topic?': TopicSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
