import { os } from '@orpc/server'
import { type } from 'arktype'

export const getUserActionsJson = os
  .route({
    method: 'GET',
    path: '/user_actions.json',
    tags: ['Users'],
    summary: 'Get a list of user actions',
    successDescription: 'response',
  })
  .input(
    type({
      offset: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      username: type('string'),
      filter: type('string'),
    }),
  )
  .output(
    type({
      user_actions: type(
        type({
          excerpt: 'string',
          action_type: 'number.integer',
          created_at: 'string',
          avatar_template: 'string',
          acting_avatar_template: 'string',
          slug: 'string',
          topic_id: 'number.integer',
          target_user_id: 'number.integer',
          target_name: 'string | null',
          target_username: 'string',
          post_number: 'number.integer',
          post_id: 'string | null',
          username: 'string',
          name: 'string | null',
          user_id: 'number.integer',
          acting_username: 'string',
          acting_name: 'string | null',
          acting_user_id: 'number.integer',
          title: 'string',
          deleted: 'boolean',
          hidden: 'string | null',
          post_type: 'string | null',
          action_code: 'string | null',
          category_id: 'number.integer',
          closed: 'boolean',
          archived: 'boolean',
          '+': 'reject',
        }),
      ).array(),
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
