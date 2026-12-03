import { os } from '@orpc/server'

export const getContactSuggestions = os
  .route({
    method: 'GET',
    path: '/contact-suggestions',
    tags: ['Contact Suggestions'],
    summary: 'List Contact Suggestions',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
