import { os } from '@orpc/server'
import * as z from 'zod'

export const postUpdateUsername = os
  .route({
    method: 'POST',
    path: '/update_username',
    summary: 'edits username.',
    successDescription: 'username successfully set',
  })
  .input(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
