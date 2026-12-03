import { os } from '@orpc/server'
import * as v from 'valibot'
import { InviteSchema, UserSchema } from '../components'

export const postUsersInvite = os
  .route({
    method: 'POST',
    path: '/users.invite',
    tags: ['Users'],
    summary: 'Invite users',
    description:
      'Send email invitations to one or more users to join the workspace. Invitations include a link to create an account and join the workspace.',
  })
  .input(
    v.object({
      invites: v.array(InviteSchema),
      suppressEmail: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If true, the invitation emails will not be sent to the invited users. Defaults to false.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        data: v.partial(v.object({ sent: v.array(InviteSchema), users: v.array(UserSchema) })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
