import { os } from '@orpc/server'
import * as z from 'zod'

export const postGetSuggestedSpeakers = os
  .route({
    method: 'POST',
    path: '/get_suggested_speakers',
    summary: 'gets suggested users when you start a private room',
    successDescription: 'Returns a list of actionable notifications.',
  })
  .input(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
