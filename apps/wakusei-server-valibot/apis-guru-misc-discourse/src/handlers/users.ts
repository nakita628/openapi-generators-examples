import { os } from '@orpc/server'
import * as v from 'valibot'

export const putUsersPasswordResetTokenJson = os
  .route({
    method: 'PUT',
    path: '/users/password-reset/{token}.json',
    tags: ['Users'],
    summary: 'Change password',
    successDescription: 'success response',
  })
  .input(v.object({ token: v.string(), password: v.string(), username: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
