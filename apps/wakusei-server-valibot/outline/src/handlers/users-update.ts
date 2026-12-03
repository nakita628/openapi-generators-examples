import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.maxCodePoints(255)),
        language: v.string(),
        avatarUrl: v.pipe(v.string(), v.url()),
        preferences: v.pipe(
          v.partial(
            v.object({
              sidebarSectionOrder: v.pipe(
                v.array(v.picklist(['starred', 'shared', 'collections'])),
                v.description(
                  'The order in which the top-level sections appear in the sidebar of the app UI.',
                ),
              ),
            }),
          ),
          v.description(
            'User-level preference flags. Only the fields supplied are updated; existing values for other preferences are preserved.',
          ),
        ),
      }),
    ),
  )
  .output(v.partial(v.object({ data: UserSchema, policies: v.array(PolicySchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
