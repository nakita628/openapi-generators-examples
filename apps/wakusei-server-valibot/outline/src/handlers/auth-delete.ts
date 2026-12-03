import { os } from '@orpc/server'
import * as v from 'valibot'

export const postAuthDelete = os
  .route({
    method: 'POST',
    path: '/auth.delete',
    tags: ['Auth'],
    summary: 'Sign out',
    description:
      "Sign out the authenticated user. This rotates the user's token secret, immediately invalidating all existing API tokens and sessions for that user.",
  })
  .input(v.object({}))
  .output(v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
