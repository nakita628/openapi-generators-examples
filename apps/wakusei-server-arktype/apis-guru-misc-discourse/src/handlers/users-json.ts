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
      'active?': type('boolean').describe(
        'This param requires an api key in the request header\nor it will be ignored',
      ),
      'approved?': 'boolean',
      email: 'string',
      'external_ids?': type({}),
      name: 'string',
      password: 'string',
      'user_fields[1]?': 'boolean',
      username: 'string',
      '+': 'reject',
    }),
  )
  .output(
    type({
      active: 'boolean',
      message: 'string',
      success: 'boolean',
      'user_id?': 'number.integer',
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
