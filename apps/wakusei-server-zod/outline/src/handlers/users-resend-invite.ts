import { os } from '@orpc/server'
import * as z from 'zod'

export const postUsersResendInvite = os
  .route({
    method: 'POST',
    path: '/users.resendInvite',
    tags: ['Users'],
    summary: 'Resend a user invite',
    description:
      'Resend the invitation email to a user who has been invited but has not yet signed in. Only applies to users in the invited state.',
  })
  .input(z.object({ id: z.uuid().meta({ description: 'Identifier for the invited user.' }) }))
  .output(
    z.object({
      success: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
