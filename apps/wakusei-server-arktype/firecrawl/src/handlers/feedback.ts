import { os } from '@orpc/server'
import { EndpointFeedbackRequestSchema, FeedbackResponseSchema } from '../components'

export const postFeedback = os
  .route({
    method: 'POST',
    path: '/feedback',
    tags: ['Feedback'],
    summary: 'Submit feedback for a v2 job',
    successDescription: 'Feedback recorded',
  })
  .input(EndpointFeedbackRequestSchema)
  .output(FeedbackResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
