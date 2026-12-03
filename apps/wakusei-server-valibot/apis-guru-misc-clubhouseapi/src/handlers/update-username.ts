import { os } from '@orpc/server'
import * as v from 'valibot'

export const postUpdateUsername = os
  .route({
    method: 'POST',
    path: '/update_username',
    summary: 'edits username.',
    successDescription: 'username successfully set',
  })
  .input(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
