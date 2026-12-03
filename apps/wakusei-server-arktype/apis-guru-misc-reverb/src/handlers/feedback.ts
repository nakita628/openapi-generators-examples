import { os } from '@orpc/server'
import { type } from 'arktype'

export const getFeedbackFeedbackId = os
  .route({
    method: 'GET',
    path: '/feedback/{feedback_id}',
    tags: ['feedback'],
    summary: 'Feedback details',
    description: 'Feedback details',
  })
  .input(type({ feedback_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
