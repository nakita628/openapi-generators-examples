import { os } from '@orpc/server'
import { type } from 'arktype'

export const postGetSuggestedSpeakers = os
  .route({
    method: 'POST',
    path: '/get_suggested_speakers',
    summary: 'gets suggested users when you start a private room',
    successDescription: 'Returns a list of actionable notifications.',
  })
  .input(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
