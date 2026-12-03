import { os } from '@orpc/server'
import {
  DeleteEntityRecognizerRequestSchema,
  DeleteEntityRecognizerResponseSchema,
} from '../components'

export const postXAmzTargetComprehend20171127DeleteEntityRecognizer = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.DeleteEntityRecognizer',
    description:
      '<p>Deletes an entity recognizer.</p> <p>Only those recognizers that are in terminated states (IN_ERROR, TRAINED) will be deleted. If an active inference job is using the model, a <code>ResourceInUseException</code> will be returned.</p> <p>This is an asynchronous action that puts the recognizer into a DELETING state, and it is then removed by a background job. Once removed, the recognizer disappears from your account and is no longer available for use. </p>',
    successDescription: 'Success',
  })
  .input(DeleteEntityRecognizerRequestSchema)
  .output(DeleteEntityRecognizerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
