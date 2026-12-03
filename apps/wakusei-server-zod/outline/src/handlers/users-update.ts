import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      name: z.string().max(255).exactOptional(),
      language: z.string().exactOptional(),
      avatarUrl: z.url().exactOptional(),
      preferences: z
        .object({
          sidebarSectionOrder: z
            .array(z.enum(['starred', 'shared', 'collections']))
            .meta({
              description:
                'The order in which the top-level sections appear in the sidebar of the app UI.',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'User-level preference flags. Only the fields supplied are updated; existing values for other preferences are preserved.',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({ data: UserSchema.exactOptional(), policies: z.array(PolicySchema).exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
