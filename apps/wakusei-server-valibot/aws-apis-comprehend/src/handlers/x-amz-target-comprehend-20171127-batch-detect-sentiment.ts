import { os } from '@orpc/server'
import {
  BatchDetectSentimentRequestSchema,
  BatchDetectSentimentResponseSchema,
} from '../components'

export const postXAmzTargetComprehend20171127BatchDetectSentiment = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.BatchDetectSentiment',
    description:
      'Inspects a batch of documents and returns an inference of the prevailing sentiment, <code>POSITIVE</code>, <code>NEUTRAL</code>, <code>MIXED</code>, or <code>NEGATIVE</code>, in each one.',
    successDescription: 'Success',
  })
  .input(BatchDetectSentimentRequestSchema)
  .output(BatchDetectSentimentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
