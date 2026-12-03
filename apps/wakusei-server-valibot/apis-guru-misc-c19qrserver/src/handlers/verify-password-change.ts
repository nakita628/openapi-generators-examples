import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.partial(
      v.object({
        guid: v.pipe(
          v.string(),
          v.description('The password reset code'),
          v.metadata({ examples: ['d5e53b3a-ffc1-4436-b085-04aaed5ec861'] }),
        ),
        password: v.pipe(
          v.string(),
          v.description('The new password'),
          v.metadata({ examples: ['hunter3'] }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
