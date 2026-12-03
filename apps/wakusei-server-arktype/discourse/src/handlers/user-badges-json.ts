import { os } from '@orpc/server'
import { type } from 'arktype'

export const postUserBadgesJson = os
  .route({
    method: 'POST',
    path: '/user_badges.json',
    tags: ['Badges', 'Users'],
    summary: 'Grant a badge to a user',
    successDescription: 'badge granted',
  })
  .input(type('unknown | unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
