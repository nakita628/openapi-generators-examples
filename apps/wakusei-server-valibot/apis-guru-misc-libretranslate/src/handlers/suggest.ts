import { os } from '@orpc/server'

export const postSuggest = os
  .route({
    method: 'POST',
    path: '/suggest',
    tags: ['feedback'],
    summary: 'Submit a suggestion to improve a translation',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
