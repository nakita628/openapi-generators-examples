import { os } from '@orpc/server'
import * as v from 'valibot'

export const postGetSuggestedSpeakers = os
  .route({
    method: 'POST',
    path: '/get_suggested_speakers',
    summary: 'gets suggested users when you start a private room',
    successDescription: 'Returns a list of actionable notifications.',
  })
  .input(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
