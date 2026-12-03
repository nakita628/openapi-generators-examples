import { os } from '@orpc/server'
import { type } from 'arktype'
import { ObjsChannelSchema } from '../components'

export const getAdminConversationsSearch = os
  .route({
    method: 'GET',
    path: '/admin.conversations.search',
    tags: ['admin.conversations', 'admin'],
    description: 'Search for public or private channels in an Enterprise organization.',
    successDescription: 'Typical success response',
  })
  .input(
    type({
      'team_ids?': type('string'),
      'query?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': type('string'),
      'search_channel_types?': type('string'),
      'sort?': type('string'),
      'sort_dir?': type('string'),
    }),
  )
  .output(
    type({
      channels: type(ObjsChannelSchema).array(),
      next_cursor: 'string',
      '+': 'reject',
    }).describe('Schema for successful response of admin.conversations.search'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
