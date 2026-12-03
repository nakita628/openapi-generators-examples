import { os } from '@orpc/server'

export const postGetReleaseNotes = os
  .route({
    method: 'POST',
    path: '/get_release_notes',
    summary: 'gets release notes.',
    successDescription: 'the response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
