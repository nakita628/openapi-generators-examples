import { os } from '@orpc/server'
import * as v from 'valibot'

export const getFeedbackFeedbackId = os
  .route({
    method: 'GET',
    path: '/feedback/{feedback_id}',
    tags: ['feedback'],
    summary: 'Feedback details',
    description: 'Feedback details',
  })
  .input(v.object({ feedback_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
