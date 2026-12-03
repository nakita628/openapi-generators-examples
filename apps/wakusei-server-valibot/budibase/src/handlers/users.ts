import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ userId: v.string() }))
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
    v.object({
      userId: v.string(),
      email: v.pipe(
        v.string(),
        v.description('The email address of the user, this must be unique.'),
      ),
      password: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The password of the user if using password based login - this will never be returned. This can be left out of subsequent requests (updates) and will be enriched back into the user structure.',
          ),
        ),
      ),
      status: v.optional(
        v.pipe(v.literal('active'), v.description('The status of the user, if they are active.')),
      ),
      firstName: v.optional(v.pipe(v.string(), v.description('The first name of the user'))),
      lastName: v.optional(v.pipe(v.string(), v.description('The last name of the user'))),
      forceResetPassword: v.optional(
        v.pipe(
          v.boolean(),
          v.description('If set to true forces the user to reset their password on first login.'),
        ),
      ),
      builder: v.optional(
        v.pipe(
          v.partial(
            v.object({
              global: v.pipe(
                v.boolean(),
                v.description(
                  'If set to true the user will be able to build any app in the system.',
                ),
              ),
            }),
          ),
          v.description(
            'Describes if the user is a builder user or not. This field can only be set on a business or enterprise license.',
          ),
        ),
      ),
      admin: v.optional(
        v.pipe(
          v.partial(
            v.object({
              global: v.pipe(
                v.boolean(),
                v.description('If set to true the user will be able to administrate the system.'),
              ),
            }),
          ),
          v.description(
            'Describes if the user is an admin user or not. This field can only be set on a business or enterprise license.',
          ),
        ),
      ),
      roles: v.optional(
        v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.description(
                'A map of app ID (production app ID, minus the _dev component) to a role ID, e.g. ADMIN.',
              ),
            ),
          ),
          v.description(
            'Contains the roles of the user per app (assuming they are not a builder user). This field can only be set on a business or enterprise license.',
          ),
        ),
      ),
      userGroups: v.optional(
        v.pipe(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^gr_/))),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description(
            "The IDs of the user's groups. Find group IDs using GET /workspaces/{workspaceId}/groups or the Copy group ID button in Settings > People > Groups. Requires a global admin and the user groups and expanded public API features. On update, replaces memberships; omit to preserve them or provide an empty array to remove all memberships. SCIM-managed memberships cannot be added or removed. New users without group assignments receive the default group, if configured.",
          ),
        ),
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
  .input(v.object({ userId: v.string() }))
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
