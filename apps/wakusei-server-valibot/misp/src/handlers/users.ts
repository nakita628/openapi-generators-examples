import { os } from '@orpc/server'
import * as v from 'valibot'
import { UserIdSchema } from '../components'

export const postUsersInitiatePasswordResetUserIdFirstTimeReset = os
  .route({
    method: 'POST',
    path: '/users/initiatePasswordReset/{userId}/{firstTimeReset}',
    tags: ['Users'],
    summary: 'Reset user password',
    successDescription: 'Reset user password response',
  })
  .input(v.object({ userId: UserIdSchema, firstTimeReset: v.picklist(['0', '1']) }))
  .output(
    v.partial(
      v.object({
        saved: v.boolean(),
        success: v.pipe(v.string(), v.metadata({ examples: ['New credentials sent.'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersTotpDeleteUserId = os
  .route({
    method: 'DELETE',
    path: '/users/totp_delete/{userId}',
    tags: ['Users'],
    summary: 'Delete user TOTP',
    successDescription: 'Delete user TOTP response',
  })
  .input(v.object({ userId: UserIdSchema }))
  .output(
    v.partial(
      v.object({
        saved: v.boolean(),
        success: v.boolean(),
        name: v.pipe(v.string(), v.metadata({ examples: ['User TOTP deleted.'] })),
        message: v.pipe(v.string(), v.metadata({ examples: ['User TOTP deleted.'] })),
        url: v.pipe(v.string(), v.metadata({ examples: ['/users/totp_delete/1'] })),
        id: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
