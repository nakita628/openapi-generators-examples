import { os } from '@orpc/server'
import {
  DeleteDocumentClassifierRequestSchema,
  DeleteDocumentClassifierResponseSchema,
} from '../components'

export const postXAmzTargetComprehend20171127DeleteDocumentClassifier = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.DeleteDocumentClassifier',
    description:
      '<p>Deletes a previously created document classifier</p> <p>Only those classifiers that are in terminated states (IN_ERROR, TRAINED) will be deleted. If an active inference job is using the model, a <code>ResourceInUseException</code> will be returned.</p> <p>This is an asynchronous action that puts the classifier into a DELETING state, and it is then removed by a background job. Once removed, the classifier disappears from your account and is no longer available for use. </p>',
    successDescription: 'Success',
  })
  .input(DeleteDocumentClassifierRequestSchema)
  .output(DeleteDocumentClassifierResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
