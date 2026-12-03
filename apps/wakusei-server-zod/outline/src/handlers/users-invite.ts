import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      invites: z.array(InviteSchema),
      suppressEmail: z
        .boolean()
        .meta({
          description:
            'If true, the invitation emails will not be sent to the invited users. Defaults to false.',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z
        .object({
          sent: z.array(InviteSchema).exactOptional(),
          users: z.array(UserSchema).exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
