import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      old_password: z
        .string()
        .meta({ description: 'The old (current) password', examples: ['hunter3'] })
        .exactOptional(),
      password: z
        .string()
        .meta({ description: 'The new password', examples: ['hunter4'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
