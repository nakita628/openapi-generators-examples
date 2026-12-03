import { os } from '@orpc/server'
import { type } from 'arktype'
import { TopicSchema } from '../components'

export const getRestMethodFlickrGroupsDiscussTopicsGetList = os
  .route({
    method: 'GET',
    path: '/rest?method=flickr.groups.discuss.topics.getList',
    tags: ['Public'],
    description: 'Get a list of discussion topics in a group.',
  })
  .input(
    type({
      api_key: type('string'),
      'group_id?': type('string').and(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(
    type({
      'iconfarm?': 'number',
      'iconserver?': 'number',
      'ispoolmoderated?': 'boolean',
      'lang?': 'string',
      'members?': 'number',
      'name?': 'string',
      'page?': 'number',
      'pages?': 'number',
      'per_page?': 'number',
      'privacy?': 'number',
      'topics?': type(TopicSchema).array(),
      'total?': 'number',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
