import { os } from '@orpc/server'
import { type } from 'arktype'

export const postChangePassword = os
  .route({
    method: 'POST',
    path: '/changePassword',
    tags: ['Passwords'],
    summary: 'Used for changing your password',
    description: 'Pass in your old password and your new password',
    successDescription: 'Success',
  })
  .input(
    type({
      'old_password?': type('string').describe('The old (current) password'),
      'password?': type('string').describe('The new password'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
