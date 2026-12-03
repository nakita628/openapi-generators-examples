import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      'guid?': type('string').describe('The password reset code'),
      'password?': type('string').describe('The new password'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
