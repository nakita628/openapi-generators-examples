import { os } from '@orpc/server'
import { DetectSentimentRequestSchema, DetectSentimentResponseSchema } from '../components'

export const postXAmzTargetComprehend20171127DetectSentiment = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.DetectSentiment',
    description:
      'Inspects text and returns an inference of the prevailing sentiment (<code>POSITIVE</code>, <code>NEUTRAL</code>, <code>MIXED</code>, or <code>NEGATIVE</code>). ',
    successDescription: 'Success',
  })
  .input(DetectSentimentRequestSchema)
  .output(DetectSentimentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
