import { os } from '@orpc/server'
import { type } from 'arktype'

export const postAuthDelete = os
  .route({
    method: 'POST',
    path: '/auth.delete',
    tags: ['Auth'],
    summary: 'Sign out',
    description:
      "Sign out the authenticated user. This rotates the user's token secret, immediately invalidating all existing API tokens and sessions for that user.",
  })
  .input(type({}))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
