import { os } from '@orpc/server'

export const postFeedback = os
  .route({
    method: 'POST',
    path: '/feedback',
    tags: ['misc'],
    summary: 'Send feedback',
    description: 'Allows users to send feedback about the trashnothing.com site or apps.',
    successDescription: 'The feedback has been sent.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
