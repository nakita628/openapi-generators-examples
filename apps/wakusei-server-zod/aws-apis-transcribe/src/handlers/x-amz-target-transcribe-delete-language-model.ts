import { os } from '@orpc/server'
import { DeleteLanguageModelRequestSchema } from '../components'

export const postXAmzTargetTranscribeDeleteLanguageModel = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Transcribe.DeleteLanguageModel',
    description:
      'Deletes a custom language model. To use this operation, specify the name of the language model you want to delete using <code>ModelName</code>. custom language model names are case sensitive.',
    successDescription: 'Success',
  })
  .input(DeleteLanguageModelRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
