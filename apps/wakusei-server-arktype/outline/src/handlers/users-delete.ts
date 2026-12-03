import { os } from '@orpc/server'
import { type } from 'arktype'

export const postUsersDelete = os
  .route({
    method: 'POST',
    path: '/users.delete',
    tags: ['Users'],
    summary: 'Delete a user',
    description:
      'Deleting a user removes the object entirely. In almost every circumstance it is preferable to suspend a user, as a deleted user can be recreated by signing in with SSO again.',
  })
  .input(type({ id: type('string.uuid').describe('Unique identifier for the user.') }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
