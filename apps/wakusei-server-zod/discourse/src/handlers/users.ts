import { os } from '@orpc/server'
import * as z from 'zod'

export const putUsersPasswordResetTokenJson = os
  .route({
    method: 'PUT',
    path: '/users/password-reset/{token}.json',
    tags: ['Users'],
    summary: 'Change password',
    successDescription: 'success response',
  })
  .input(z.object({ token: z.string(), username: z.string(), password: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
