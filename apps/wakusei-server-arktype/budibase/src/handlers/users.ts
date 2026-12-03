import { os } from '@orpc/server'
import { type } from 'arktype'
import { NameSearchSchema, UserOutputSchema, UserSchema, UserSearchSchema } from '../components'

export const postUsers = os
  .route({
    method: 'POST',
    path: '/users',
    tags: ['users'],
    summary: 'Create a user',
    successDescription: 'Returns the created user.',
  })
  .input(UserSchema)
  .output(UserOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserId = os
  .route({
    method: 'GET',
    path: '/users/{userId}',
    tags: ['users'],
    summary: 'Retrieve a user',
    successDescription: 'Returns the retrieved user.',
  })
  .input(type({ userId: type('string') }))
  .output(UserOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersUserId = os
  .route({
    method: 'PUT',
    path: '/users/{userId}',
    tags: ['users'],
    summary: 'Update a user',
    successDescription: 'Returns the updated user.',
  })
  .input(
    type({
      userId: type('string'),
      email: type('string').describe('The email address of the user, this must be unique.'),
      'password?': type('string').describe(
        'The password of the user if using password based login - this will never be returned. This can be left out of subsequent requests (updates) and will be enriched back into the user structure.',
      ),
      'status?': type("'active'").describe('The status of the user, if they are active.'),
      'firstName?': type('string').describe('The first name of the user'),
      'lastName?': type('string').describe('The last name of the user'),
      'forceResetPassword?': type('boolean').describe(
        'If set to true forces the user to reset their password on first login.',
      ),
      'builder?': type({
        'global?': type('boolean').describe(
          'If set to true the user will be able to build any app in the system.',
        ),
      }).describe(
        'Describes if the user is a builder user or not. This field can only be set on a business or enterprise license.',
      ),
      'admin?': type({
        'global?': type('boolean').describe(
          'If set to true the user will be able to administrate the system.',
        ),
      }).describe(
        'Describes if the user is an admin user or not. This field can only be set on a business or enterprise license.',
      ),
      'roles?': type({
        '[string]': type('string').describe(
          'A map of app ID (production app ID, minus the _dev component) to a role ID, e.g. ADMIN.',
        ),
      }).describe(
        'Contains the roles of the user per app (assuming they are not a builder user). This field can only be set on a business or enterprise license.',
      ),
      'userGroups?': type(type('string').and(/^gr_/))
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe(
          "The IDs of the user's groups. Find group IDs using GET /workspaces/{workspaceId}/groups or the Copy group ID button in Settings > People > Groups. Requires a global admin and the user groups and expanded public API features. On update, replaces memberships; omit to preserve them or provide an empty array to remove all memberships. SCIM-managed memberships cannot be added or removed. New users without group assignments receive the default group, if configured.",
        ),
    }),
  )
  .output(UserOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserId = os
  .route({
    method: 'DELETE',
    path: '/users/{userId}',
    tags: ['users'],
    summary: 'Delete a user',
    successDescription: 'Returns the deleted user.',
  })
  .input(type({ userId: type('string') }))
  .output(UserOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersSearch = os
  .route({
    method: 'POST',
    path: '/users/search',
    tags: ['users'],
    summary: 'Search for users',
    description: 'Based on user properties (currently only name) search for users.',
    successDescription: 'Returns the found users based on search parameters.',
  })
  .input(NameSearchSchema)
  .output(UserSearchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
