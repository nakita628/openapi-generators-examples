import { os } from '@orpc/server'
import { type } from 'arktype'

export const postUsersJson = os
  .route({
    method: 'POST',
    path: '/users.json',
    tags: ['Users'],
    summary: 'Creates a user',
    successDescription: 'user created',
  })
  .input(
    type({
      name: 'string',
      email: 'string',
      password: 'string',
      username: 'string',
      'active?': type('boolean').describe(
        'This param requires an admin api key in the request\nheader or it will be ignored',
      ),
      'approved?': 'boolean',
      'user_fields?': type({ '1?': 'boolean', '+': 'delete' }),
      'external_ids?': type({}),
      '+': 'reject',
    }),
  )
  .output(
    type({
      success: 'boolean',
      active: 'boolean',
      message: 'string',
      'user_id?': 'number.integer',
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
