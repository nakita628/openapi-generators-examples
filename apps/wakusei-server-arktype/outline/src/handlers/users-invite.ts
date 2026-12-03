import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      invites: type(InviteSchema).array(),
      'suppressEmail?': type('boolean').describe(
        'If true, the invitation emails will not be sent to the invited users. Defaults to false.',
      ),
    }),
  )
  .output(
    type({
      'data?': type({ 'sent?': type(InviteSchema).array(), 'users?': type(UserSchema).array() }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
