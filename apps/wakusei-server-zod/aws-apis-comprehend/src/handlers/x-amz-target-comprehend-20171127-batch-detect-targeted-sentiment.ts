import { os } from '@orpc/server'
import {
  BatchDetectTargetedSentimentRequestSchema,
  BatchDetectTargetedSentimentResponseSchema,
} from '../components'

export const postXAmzTargetComprehend20171127BatchDetectTargetedSentiment = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.BatchDetectTargetedSentiment',
    description:
      '<p>Inspects a batch of documents and returns a sentiment analysis for each entity identified in the documents.</p> <p>For more information about targeted sentiment, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-targeted-sentiment.html">Targeted sentiment</a>.</p>',
    successDescription: 'Success',
  })
  .input(BatchDetectTargetedSentimentRequestSchema)
  .output(BatchDetectTargetedSentimentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
