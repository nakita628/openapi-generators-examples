import { os } from '@orpc/server'
import { ListTagsForResourceRequestSchema, ListTagsForResourceResponseSchema } from '../components'

export const postXAmzTargetTranscribeListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Transcribe.ListTagsForResource',
    description:
      '<p>Lists all tags associated with the specified transcription job, vocabulary, model, or resource.</p> <p>To learn more about using tags with Amazon Transcribe, refer to <a href="https://docs.aws.amazon.com/transcribe/latest/dg/tagging.html">Tagging resources</a>.</p>',
    successDescription: 'Success',
  })
  .input(ListTagsForResourceRequestSchema)
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
