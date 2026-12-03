import { os } from '@orpc/server'
import * as z from 'zod'

export const postVerifyPasswordChange = os
  .route({
    method: 'POST',
    path: '/verifyPasswordChange',
    tags: ['Passwords'],
    summary: 'Used for resetting your password when you forgot it',
    description:
      'Another endpoint will generate a password reset code for you. You should  use the client app to submit the reset code along with the new password to change your password.\n',
    successDescription: 'Success',
  })
  .input(
    z.object({
      guid: z
        .string()
        .meta({
          description: 'The password reset code',
          examples: ['d5e53b3a-ffc1-4436-b085-04aaed5ec861'],
        })
        .exactOptional(),
      password: z
        .string()
        .meta({ description: 'The new password', examples: ['hunter3'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
