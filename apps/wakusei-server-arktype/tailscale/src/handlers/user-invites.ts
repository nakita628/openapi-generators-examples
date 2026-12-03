import { os } from '@orpc/server'
import { type } from 'arktype'
import { UserInviteSchema } from '../components'

export const getUserInvitesUserInviteId = os
  .route({
    method: 'GET',
    path: '/user-invites/{userInviteId}',
    tags: ['UserInvites'],
    summary: 'Get a user invite',
    description: 'Retrieve a specific user invite.\n',
    successDescription: 'Successful operation.',
  })
  .input(type({ userInviteId: type('string') }))
  .output(UserInviteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserInvitesUserInviteId = os
  .route({
    method: 'DELETE',
    path: '/user-invites/{userInviteId}',
    tags: ['UserInvites'],
    summary: 'Delete a user invite',
    description:
      'Deletes a specific user invite.\n\n> ⓘ Only permitted for user-owned keys, because invites require an inviting user.\n',
    successDescription: 'Successful operation.',
  })
  .input(type({ userInviteId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserInvitesUserInviteIdResend = os
  .route({
    method: 'POST',
    path: '/user-invites/{userInviteId}/resend',
    tags: ['UserInvites'],
    summary: 'Resend a user invite',
    description:
      'Resend a user invite by email. You can only use this if the specified invite\nwas originally created with an email specified.\nRefer to [creating user invites for a tailnet](#tag/userinvites/post/tailnet/{tailnet}/user-invites).\n\nNote: Invite resends are rate limited to one per minute.\n\n> ⓘ Only permitted for user-owned keys, because invites require an inviting user.\n',
    successDescription: 'Successful operation.',
  })
  .input(type({ userInviteId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
