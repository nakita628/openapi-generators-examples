import { os } from '@orpc/server'
import { type } from 'arktype'
import { PolicySchema, UserRoleSchema, UserSchema } from '../components'

export const postUsersUpdateRole = os
  .route({
    method: 'POST',
    path: '/users.update_role',
    tags: ['Users'],
    summary: 'Change a users role',
    description: 'Change the role of a user, only available to admin authorization.',
  })
  .input(
    type({
      id: type('string.uuid').describe('Unique identifier for the user.'),
      role: UserRoleSchema,
    }),
  )
  .output(type({ 'data?': UserSchema, 'policies?': type(PolicySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
