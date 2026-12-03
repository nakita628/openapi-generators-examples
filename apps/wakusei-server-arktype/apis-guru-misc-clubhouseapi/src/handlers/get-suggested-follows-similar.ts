import { os } from '@orpc/server'
import { type } from 'arktype'

export const postGetSuggestedFollowsSimilar = os
  .route({
    method: 'POST',
    path: '/get_suggested_follows_similar',
    summary: "find similar users. (The Sparkles button on Clubhouse's profile page)",
    successDescription: 'Returns a list of users. Bios truncated to 80 chars.',
  })
  .input(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
