import { os } from '@orpc/server'
import * as z from 'zod'

export const postUserBadgesJson = os
  .route({
    method: 'POST',
    path: '/user_badges.json',
    tags: ['Badges', 'Users'],
    summary: 'Grant a badge to a user',
    successDescription: 'badge granted',
  })
  .input(z.union([z.any(), z.any()]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
