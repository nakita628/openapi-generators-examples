import { os } from '@orpc/server'
import * as z from 'zod'
import { UserIdSchema } from '../components'

export const postUsersInitiatePasswordResetUserIdFirstTimeReset = os
  .route({
    method: 'POST',
    path: '/users/initiatePasswordReset/{userId}/{firstTimeReset}',
    tags: ['Users'],
    summary: 'Reset user password',
    successDescription: 'Reset user password response',
  })
  .input(z.object({ userId: UserIdSchema, firstTimeReset: z.enum(['0', '1']) }))
  .output(
    z.object({
      saved: z.boolean().exactOptional(),
      success: z
        .string()
        .meta({ examples: ['New credentials sent.'] })
        .exactOptional(),
    }),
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
  .input(z.object({ userId: UserIdSchema }))
  .output(
    z.object({
      saved: z.boolean().exactOptional(),
      success: z.boolean().exactOptional(),
      name: z
        .string()
        .meta({ examples: ['User TOTP deleted.'] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['User TOTP deleted.'] })
        .exactOptional(),
      url: z
        .string()
        .meta({ examples: ['/users/totp_delete/1'] })
        .exactOptional(),
      id: z
        .string()
        .meta({ examples: ['1'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
