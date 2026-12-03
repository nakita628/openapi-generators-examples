import { os } from '@orpc/server'
import * as z from 'zod'

export const getFeedbackFeedbackId = os
  .route({
    method: 'GET',
    path: '/feedback/{feedback_id}',
    tags: ['feedback'],
    summary: 'Feedback details',
    description: 'Feedback details',
  })
  .input(z.object({ feedback_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
