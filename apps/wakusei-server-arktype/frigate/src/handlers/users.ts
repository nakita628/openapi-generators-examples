import { os } from '@orpc/server'
import { type } from 'arktype'
import { AppPostUsersBodySchema } from '../components'

export const getUsers = os
  .route({
    method: 'GET',
    path: '/users',
    tags: ['Auth'],
    summary: 'Get all users',
    description:
      '**Access:** Admin role required.\n\nReturns a list of all users with their usernames and roles. Requires admin role. Each user object contains the username and assigned role.',
    successDescription: 'Successful Response',
  })
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsers = os
  .route({
    method: 'POST',
    path: '/users',
    tags: ['Auth'],
    summary: 'Create new user',
    description:
      '**Access:** Admin role required.\n\nCreates a new user with the specified username, password, and role. Requires admin role. Password must be at least 12 characters long.',
    successDescription: 'Successful Response',
  })
  .input(AppPostUsersBodySchema)
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUsername = os
  .route({
    method: 'DELETE',
    path: '/users/{username}',
    tags: ['Auth'],
    summary: 'Delete user',
    description:
      '**Access:** Admin role required.\n\nDeletes a user by username. The built-in admin user cannot be deleted. Requires admin role. Returns success message or error if user not found.',
    successDescription: 'Successful Response',
  })
  .input(type({ username: type('string') }))
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersUsernamePassword = os
  .route({
    method: 'PUT',
    path: '/users/{username}/password',
    tags: ['Auth'],
    summary: 'Update user password',
    description:
      "**Access:** Any authenticated user.\n\nUpdates a user's password. Users can only change their own password unless they have admin role. Requires the current password to verify identity for non-admin users. Password must be at least 12 characters long. If user changes their own password, a new JWT cookie is automatically issued.",
    successDescription: 'Successful Response',
  })
  .input(
    type({
      username: type('string'),
      password: type('string'),
      'old_password?': type('string | null'),
    }),
  )
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersUsernameRole = os
  .route({
    method: 'PUT',
    path: '/users/{username}/role',
    tags: ['Auth'],
    summary: 'Update user role',
    description:
      "**Access:** Admin role required.\n\nUpdates a user's role. The built-in admin user's role cannot be modified. Requires admin role. Valid roles are defined in the configuration.",
    successDescription: 'Successful Response',
  })
  .input(type({ username: type('string'), role: type('string') }))
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
