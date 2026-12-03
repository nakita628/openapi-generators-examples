import { os } from '@orpc/server'
import { type } from 'arktype'
import { UserIdSchema } from '../components'

export const postUsersInitiatePasswordResetUserIdFirstTimeReset = os
  .route({
    method: 'POST',
    path: '/users/initiatePasswordReset/{userId}/{firstTimeReset}',
    tags: ['Users'],
    summary: 'Reset user password',
    successDescription: 'Reset user password response',
  })
  .input(type({ userId: UserIdSchema, firstTimeReset: type("'0' | '1'") }))
  .output(type({ 'saved?': 'boolean', 'success?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersTotpDeleteUserId = os
  .route({
    method: 'DELETE',
    path: '/users/totp_delete/{userId}',
    tags: ['Users'],
    summary: 'Delete user TOTP',
    successDescription: 'Delete user TOTP response',
  })
  .input(type({ userId: UserIdSchema }))
  .output(
    type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
      'id?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
