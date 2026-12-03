import { os } from '@orpc/server'
import { type } from 'arktype'

export const postUpdateUsername = os
  .route({
    method: 'POST',
    path: '/update_username',
    summary: 'edits username.',
    successDescription: 'username successfully set',
  })
  .input(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
