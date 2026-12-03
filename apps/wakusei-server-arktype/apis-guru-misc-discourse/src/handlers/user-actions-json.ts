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
          acting_avatar_template: 'string',
          acting_name: 'string | null',
          acting_user_id: 'number.integer',
          acting_username: 'string',
          action_code: 'string | null',
          action_type: 'number.integer',
          archived: 'boolean',
          avatar_template: 'string',
          category_id: 'number.integer',
          closed: 'boolean',
          created_at: 'string',
          deleted: 'boolean',
          excerpt: 'string',
          hidden: 'string | null',
          name: 'string | null',
          post_id: 'string | null',
          post_number: 'number.integer',
          post_type: 'string | null',
          slug: 'string',
          target_name: 'string | null',
          target_user_id: 'number.integer',
          target_username: 'string',
          title: 'string',
          topic_id: 'number.integer',
          user_id: 'number.integer',
          username: 'string',
          '+': 'reject',
        }),
      ).array(),
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
