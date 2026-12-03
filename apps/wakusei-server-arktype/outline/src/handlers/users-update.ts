import { os } from '@orpc/server'
import { type } from 'arktype'
import { PolicySchema, UserSchema } from '../components'

export const postUsersUpdate = os
  .route({
    method: 'POST',
    path: '/users.update',
    tags: ['Users'],
    summary: 'Update a user',
    description:
      'Update a users name or avatar. If no `id` is passed then the user associated with the authentication will be updated by default.',
  })
  .input(
    type({
      'name?': type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
      'language?': 'string',
      'avatarUrl?': 'string.url',
      'preferences?': type({
        'sidebarSectionOrder?': type("'starred' | 'shared' | 'collections'")
          .array()
          .describe(
            'The order in which the top-level sections appear in the sidebar of the app UI.',
          ),
      }).describe(
        'User-level preference flags. Only the fields supplied are updated; existing values for other preferences are preserved.',
      ),
    }),
  )
  .output(type({ 'data?': UserSchema, 'policies?': type(PolicySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
