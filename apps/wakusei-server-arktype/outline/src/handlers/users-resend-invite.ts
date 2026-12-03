import { os } from '@orpc/server'
import { type } from 'arktype'

export const postUsersResendInvite = os
  .route({
    method: 'POST',
    path: '/users.resendInvite',
    tags: ['Users'],
    summary: 'Resend a user invite',
    description:
      'Resend the invitation email to a user who has been invited but has not yet signed in. Only applies to users in the invited state.',
  })
  .input(type({ id: type('string.uuid').describe('Identifier for the invited user.') }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
