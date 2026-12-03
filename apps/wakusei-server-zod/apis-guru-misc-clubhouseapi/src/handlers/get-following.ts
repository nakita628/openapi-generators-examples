import { os } from '@orpc/server'
import * as z from 'zod'

export const postGetFollowing = os
  .route({
    method: 'POST',
    path: '/get_following',
    summary:
      'get a list of the users and clubs that this user is following. Returned users have bios truncated to ~80 characters.',
    successDescription: 'returns list of users and clubs',
  })
  .input(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
