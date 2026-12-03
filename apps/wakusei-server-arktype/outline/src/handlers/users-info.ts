import { os } from '@orpc/server'
import { type } from 'arktype'
import { PolicySchema, UserSchema } from '../components'

export const postUsersInfo = os
  .route({
    method: 'POST',
    path: '/users.info',
    tags: ['Users'],
    summary: 'Retrieve a user',
    description:
      'Retrieve the details of a user by their unique identifier, including their name, email, avatar, and role within the workspace.',
  })
  .input(type({ id: type('string.uuid').describe('Unique identifier for the user.') }))
  .output(type({ 'data?': UserSchema, 'policies?': type(PolicySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
