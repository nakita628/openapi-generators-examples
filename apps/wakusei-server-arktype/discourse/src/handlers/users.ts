import { os } from '@orpc/server'
import { type } from 'arktype'

export const putUsersPasswordResetTokenJson = os
  .route({
    method: 'PUT',
    path: '/users/password-reset/{token}.json',
    tags: ['Users'],
    summary: 'Change password',
    successDescription: 'success response',
  })
  .input(type({ token: type('string'), username: type('string'), password: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
