import { os } from '@orpc/server'
import * as v from 'valibot'

export const postUserBadgesJson = os
  .route({
    method: 'POST',
    path: '/user_badges.json',
    tags: ['Badges', 'Users'],
    summary: 'Grant a badge to a user',
    successDescription: 'badge granted',
  })
  .input(v.union([v.any(), v.any()]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
