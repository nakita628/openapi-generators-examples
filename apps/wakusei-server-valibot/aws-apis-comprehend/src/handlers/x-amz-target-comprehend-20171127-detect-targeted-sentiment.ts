import { os } from '@orpc/server'
import {
  DetectTargetedSentimentRequestSchema,
  DetectTargetedSentimentResponseSchema,
} from '../components'

export const postXAmzTargetComprehend20171127DetectTargetedSentiment = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.DetectTargetedSentiment',
    description:
      '<p>Inspects the input text and returns a sentiment analysis for each entity identified in the text.</p> <p>For more information about targeted sentiment, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-targeted-sentiment.html">Targeted sentiment</a>.</p>',
    successDescription: 'Success',
  })
  .input(DetectTargetedSentimentRequestSchema)
  .output(DetectTargetedSentimentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
