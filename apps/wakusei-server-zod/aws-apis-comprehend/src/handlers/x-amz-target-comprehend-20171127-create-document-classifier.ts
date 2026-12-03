import { os } from '@orpc/server'
import {
  CreateDocumentClassifierRequestSchema,
  CreateDocumentClassifierResponseSchema,
} from '../components'

export const postXAmzTargetComprehend20171127CreateDocumentClassifier = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.CreateDocumentClassifier',
    description:
      'Creates a new document classifier that you can use to categorize documents. To create a classifier, you provide a set of training documents that are labeled with the categories that you want to use. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/training-classifier-model.html">Training classifier models</a> in the Comprehend Developer Guide. ',
    successDescription: 'Success',
  })
  .input(CreateDocumentClassifierRequestSchema)
  .output(CreateDocumentClassifierResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
